"""Native HA Rule controls; the existing Store is the sole authority."""
from time import perf_counter
from homeassistant.components.switch import SwitchEntity
from homeassistant.const import EntityCategory
from homeassistant.core import callback
from homeassistant.exceptions import ServiceValidationError, Unauthorized
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.entity_platform import async_get_current_platform

from . import DOMAIN, notification_device_info
from .model import named_rule


async def async_setup_entry(hass, entry, async_add_entities):
    runtime = entry.runtime_data
    registry = er.async_get(hass)
    platform = async_get_current_platform()
    prefix = entry.entry_id + "_rule_"
    task = None

    async def reconcile():
        # Only configuration changes trigger this registry reconciliation.
        # Read current Store again if another edit arrives during entity setup.
        while not runtime.closed:
            rows = {r["rule_id"]: r for r in runtime.data["rules"]}
            for item in er.async_entries_for_config_entry(registry, entry.entry_id):
                if (item.domain != "switch" or item.platform != DOMAIN
                        or not item.unique_id.startswith(prefix)):
                    continue
                rid = item.unique_id[len(prefix):]
                if rid not in rows:
                    if item.entity_id in platform.entities:
                        await platform.async_remove_entity(item.entity_id)
                    if registry.async_get(item.entity_id) is not None:
                        registry.async_remove(item.entity_id)
            additions = []
            for rid, row in rows.items():
                entity_id = registry.async_get_entity_id("switch", DOMAIN, prefix + rid)
                entity = platform.entities.get(entity_id)
                if entity is not None:
                    entity.refresh(row)
                else:
                    item = registry.async_get(entity_id) if entity_id else None
                    if item is None or not item.disabled:
                        additions.append(RuleSwitch(entry, rid))
                    elif item.original_name != named_rule(row)[0]["name"]:
                        registry.async_update_entity(entity_id, original_name=named_rule(row)[0]["name"])
            if additions:
                await platform.async_add_entities(additions)
            if rows == {r["rule_id"]: r for r in runtime.data["rules"]}:
                return

    @callback
    def changed():
        nonlocal task
        if task is None or task.done():
            task = hass.async_create_task(reconcile(), "RHI notification rule controls")

    @callback
    def detach():
        runtime.rule_listener = None
        if task is not None and not task.done():
            task.cancel()

    started = perf_counter()
    await reconcile()
    runtime.startup_timings["initial_rule_reconcile"] = perf_counter() - started
    runtime.rule_listener = changed
    entry.async_on_unload(detach)


class RuleSwitch(SwitchEntity):
    """Enable/disable one persisted Rule; no source or delivery data exposed."""
    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_entity_category = EntityCategory.CONFIG
    _attr_icon = "mdi:bell-check-outline"

    def __init__(self, entry, rid):
        self.runtime = entry.runtime_data
        self.rid = rid
        self._attr_unique_id = entry.entry_id + "_rule_" + rid
        self._attr_device_info = notification_device_info(entry)
        self._read(self._row())

    def _row(self):
        return next((r for r in self.runtime.data["rules"] if r["rule_id"] == self.rid), None)

    def _read(self, row):
        self._attr_available = row is not None and not self.runtime.closed
        if row is not None:
            parsed = named_rule(row)[0]
            self._attr_name = parsed["name"]
            self._attr_is_on = parsed["enabled"]

    @callback
    def refresh(self, row):
        previous = (self.available, self.is_on, self.name)
        self._read(row)
        if self.registry_entry is not None and self.registry_entry.original_name != self.name:
            er.async_get(self.hass).async_update_entity(self.entity_id, original_name=self.name)
        if previous != (self.available, self.is_on, self.name):
            self.async_write_ha_state()

    async def _set(self, enabled):
        # Match the existing admin-only rule mutation policy. Trusted HA
        # automation with no user context remains supported, as for admin actions.
        context = self._context
        if context is not None and context.user_id is not None:
            user = await self.hass.auth.async_get_user(context.user_id)
            if user is None or not user.is_admin:
                raise Unauthorized(context=context, entity_id=self.entity_id)
        row = self._row()
        if row is None or self.runtime.closed:
            raise ServiceValidationError("Notification rule unavailable")
        parsed = named_rule(row)[0]
        if parsed["enabled"] != enabled:
            try:
                await self.runtime.set_rule(self.runtime.data["revision"], self.rid,
                                            enabled, parsed["policy"]["severity"])
            except (ValueError, KeyError, TypeError) as exc:
                raise ServiceValidationError(str(exc)) from exc
        self.refresh(self._row())

    async def async_turn_on(self, **kwargs):
        await self._set(True)

    async def async_turn_off(self, **kwargs):
        await self._set(False)
