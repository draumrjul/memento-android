package com.memento.mobile;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Hands the app the text that came with the widget / tile / shortcut / Share,
 * so it can open the quick-note box already filled in.
 */
@CapacitorPlugin(name = "Memento")
public class MementoPlugin extends Plugin {
    /** null = nothing waiting; "" = open an empty box. */
    public static String pending = null;

    @PluginMethod
    public void takeLaunch(PluginCall call) {
        JSObject o = new JSObject();
        o.put("has", pending != null);
        o.put("text", pending == null ? "" : pending);
        pending = null;
        call.resolve(o);
    }
}
