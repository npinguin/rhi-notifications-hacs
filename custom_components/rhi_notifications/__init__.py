"""Native HA pilot entry; no physical delivery before cutover qualification."""
DOMAIN = "rhi_notifications"


def notification_device_info(entry):
    from homeassistant.helpers.device_registry import DeviceInfo
    return DeviceInfo(identifiers={(DOMAIN, entry.entry_id)}, name="Robotix Notifications",
                      manufacturer="Robotix", model="Notifications")



def _validate_config(config):
    from homeassistant.helpers import config_validation as cv
    return cv.config_entry_only_config_schema(DOMAIN)(config)


CONFIG_SCHEMA = _validate_config


async def async_setup(hass, config):
    from .ha_runtime import register_services
    from .frontend import async_register_frontend
    register_services(hass)
    await async_register_frontend(hass)
    return True


async def async_setup_entry(hass, entry):
    from .ha_runtime import Runtime
    entry.runtime_data = Runtime(hass, entry)
    await entry.runtime_data.start()
    await hass.config_entries.async_forward_entry_setups(entry, ["sensor", "switch"])
    from .frontend import async_setup_ux
    async_setup_ux(hass, entry)
    return True


async def async_unload_entry(hass, entry):
    if not await hass.config_entries.async_unload_platforms(entry, ["sensor", "switch"]):
        return False
    await entry.runtime_data.shutdown()
    return True
