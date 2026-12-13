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
    from time import perf_counter
    started = perf_counter()
    from .ha_runtime import Runtime
    entry.runtime_data = runtime = Runtime(hass, entry)
    phase = perf_counter()
    runtime.startup_timings["runtime_init"] = phase - started
    await runtime.start()
    runtime.startup_timings["runtime_start"] = perf_counter() - phase
    phase = perf_counter()
    await hass.config_entries.async_forward_entry_setups(entry, ["sensor", "switch"])
    runtime.startup_timings["platform_forward"] = perf_counter() - phase
    phase = perf_counter()
    from .frontend import async_setup_ux
    async_setup_ux(hass, entry)
    runtime.startup_timings["ux_setup"] = perf_counter() - phase
    runtime.startup_timings["entry_setup"] = perf_counter() - started
    return True


async def async_unload_entry(hass, entry):
    if not await hass.config_entries.async_unload_platforms(entry, ["sensor", "switch"]):
        return False
    await entry.runtime_data.shutdown()
    return True
