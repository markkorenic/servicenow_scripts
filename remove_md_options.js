// Remove request_type fixed choices that do not pertain to Mobile Hotspots in 'Device Type' field
function onChange(control, oldValue, newValue, isLoading) {
    if (isLoading) return;

    if (g_form.getValue('device_type') == 'mobile_hotspot') {
        g_form.removeOption('request_type', 'port_out');
        g_form.removeOption('request_type', 'international');
        g_form.removeOption('request_type', 'smartphone_insurance_replace');
    }
}
