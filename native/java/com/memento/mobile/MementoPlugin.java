package com.memento.mobile;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Build;

import androidx.core.app.NotificationCompat;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.util.ArrayList;
import java.util.List;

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

    /** Shows (or clears) the Focus reminder in the notification panel. */
    @PluginMethod
    public void setFocus(PluginCall call) {
        List<String> items = new ArrayList<>();
        try {
            JSArray arr = call.getArray("items");
            if (arr != null) {
                for (int i = 0; i < arr.length(); i++) {
                    String s = arr.optString(i, "");
                    if (s != null && !s.trim().isEmpty()) items.add(s.trim());
                }
            }
        } catch (Exception ignored) {
            // show nothing
        }
        FocusNotifier.show(getContext(), items);
        call.resolve();
    }

    // ---- Acordar --------------------------------------------------------------

    @PluginMethod
    public void wakeConfig(PluginCall call) {
        Boolean en = call.getBoolean("enabled", false);
        String time = call.getString("time", "08:00");
        Integer iv = call.getInt("interval", 10);
        Integer sn = call.getInt("snooze", 10);
        Boolean sd = call.getBoolean("sound", true);
        int hour = 8, min = 0;
        try {
            String[] parts = time == null ? new String[0] : time.split(":");
            hour = Math.max(0, Math.min(23, Integer.parseInt(parts[0].trim())));
            min = Math.max(0, Math.min(59, Integer.parseInt(parts[1].trim())));
        } catch (Exception ignored) {
            // mantem 08:00
        }
        int interval = iv == null ? 10 : Math.max(1, Math.min(120, iv));
        int snooze = sn == null ? 10 : Math.max(1, Math.min(120, sn));
        WakeReceiver.configure(getContext(), en != null && en, hour, min, interval, snooze, sd == null || sd);
        call.resolve(wakeState());
    }

    /** "Acordei" (sem esperar o horario). */
    @PluginMethod
    public void wakeStart(PluginCall call) {
        WakeReceiver.startAwake(getContext());
        call.resolve(wakeState());
    }

    /** "Levantei". */
    @PluginMethod
    public void wakeStop(PluginCall call) {
        WakeReceiver.stopAwake(getContext());
        call.resolve(wakeState());
    }

    @PluginMethod
    public void wakeStatus(PluginCall call) {
        call.resolve(wakeState());
    }

    private JSObject wakeState() {
        SharedPreferences p = WakeReceiver.prefs(getContext());
        JSObject o = new JSObject();
        o.put("enabled", p.getBoolean("enabled", false));
        o.put("time", String.format(java.util.Locale.US, "%02d:%02d", p.getInt("hour", 8), p.getInt("min", 0)));
        o.put("interval", p.getInt("interval", 10));
        o.put("snooze", p.getInt("snooze", 10));
        o.put("sound", p.getBoolean("sound", true));
        o.put("awake", p.getInt("mode", 0) == 2);
        o.put("nextPrompt", p.getLong("nextPrompt", 0L));
        o.put("nextBuzz", p.getLong("nextBuzz", 0L));
        return o;
    }

    // ---- Foco rapido (notas presas nas notificacoes) ---------------------------

    /** Notas ainda nao totalmente enviadas ao PC. Tambem mostra de novo as que estao ativas. */
    @PluginMethod
    public void focusNotes(PluginCall call) {
        FocusNote.repostActive(getContext());
        JSObject o = new JSObject();
        o.put("notes", FocusNote.load(getContext()));
        call.resolve(o);
    }

    @PluginMethod
    public void focusAck(PluginCall call) {
        String id = call.getString("id", "");
        Integer phase = call.getInt("phase", 0);
        if (id != null && !id.isEmpty()) FocusNote.ack(getContext(), id, phase == null ? 0 : phase);
        call.resolve();
    }

    /** O lembrete "Foco agora" (lista do Foco) no painel de notificações. */
    static final class FocusNotifier {
        static final String CHANNEL = "memento_focus";
        static final int ID = 4201;

        private FocusNotifier() {}

        static void show(Context ctx, List<String> items) {
            NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return;
            if (items == null || items.isEmpty()) {
                nm.cancel(ID);
                return;
            }
            if (Build.VERSION.SDK_INT >= 26) {
                NotificationChannel ch = new NotificationChannel(CHANNEL, "Foco", NotificationManager.IMPORTANCE_LOW);
                ch.setDescription("Lembrete fixo do que você precisa focar");
                ch.setShowBadge(false);
                ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
                nm.createNotificationChannel(ch);
            }
            int flags = PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE;

            Intent open = new Intent(ctx, MainActivity.class);
            open.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            PendingIntent openPi = PendingIntent.getActivity(ctx, 1, open, flags);

            Intent add = new Intent(Intent.ACTION_VIEW, Uri.parse("memento://add"));
            add.setPackage(ctx.getPackageName());
            PendingIntent addPi = PendingIntent.getActivity(ctx, 2, add, flags);

            StringBuilder all = new StringBuilder();
            for (int i = 0; i < items.size(); i++) {
                if (i > 0) all.append('\n');
                all.append("• ").append(items.get(i));
            }
            NotificationCompat.Builder b = new NotificationCompat.Builder(ctx, CHANNEL)
                    .setSmallIcon(R.drawable.ic_tile_note)
                    .setContentTitle(items.size() == 1 ? "Foco agora" : "Foco agora · " + items.size())
                    .setContentText(items.get(0))
                    .setStyle(new NotificationCompat.BigTextStyle().bigText(all.toString()))
                    .setOngoing(true)
                    .setOnlyAlertOnce(true)
                    .setShowWhen(false)
                    .setPriority(NotificationCompat.PRIORITY_LOW)
                    .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                    .setContentIntent(openPi)
                    .addAction(0, "Anotar", addPi);
            try {
                nm.notify(ID, b.build());
            } catch (SecurityException ignored) {
                // notification permission not granted
            }
        }
    }
}
