package com.memento.mobile;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

import androidx.core.app.NotificationCompat;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * Foco rapido: uma coisa para fazer agora, presa como notificacao fixa ate voce tocar
 * em Concluido ou Cancelar. As notas ficam guardadas aqui e o app as envia ao PC
 * (como tarefa de hoje, sem tempo) na proxima vez que for aberto.
 */
public class FocusNote {
    static final String CHANNEL = "memento_focusnote_v1";
    static final String ACTION_DONE = "com.memento.mobile.FOCUS_DONE";
    static final String ACTION_CANCEL = "com.memento.mobile.FOCUS_CANCEL";
    private static final String PREFS = "memento_focus_notes";

    private static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    static synchronized JSONArray load(Context c) {
        try {
            return new JSONArray(prefs(c).getString("notes", "[]"));
        } catch (JSONException e) {
            return new JSONArray();
        }
    }

    private static void save(Context c, JSONArray a) {
        prefs(c).edit().putString("notes", a.toString()).apply();
    }

    static synchronized void add(Context c, String text) {
        SharedPreferences p = prefs(c);
        int seq = p.getInt("seq", 0) + 1;
        p.edit().putInt("seq", seq).apply();
        JSONArray a = load(c);
        try {
            JSONObject n = new JSONObject();
            n.put("id", System.currentTimeMillis() + "-" + seq);
            n.put("nid", 6000 + (seq % 3000));
            n.put("text", text);
            n.put("created", System.currentTimeMillis());
            n.put("state", "active");
            n.put("phase", 0);
            a.put(n);
            save(c, a);
            post(c, n);
        } catch (JSONException ignored) {
            // nada a fazer
        }
    }

    /** state = "done" ou "cancelled". */
    static synchronized void finish(Context c, String id, String state) {
        JSONArray a = load(c);
        JSONArray out = new JSONArray();
        for (int i = 0; i < a.length(); i++) {
            JSONObject n = a.optJSONObject(i);
            if (n == null) continue;
            if (id.equals(n.optString("id"))) {
                cancelNotification(c, n.optInt("nid", 6000));
                // nota cancelada que o PC nunca viu: some de vez
                if ("cancelled".equals(state) && n.optInt("phase", 0) == 0) continue;
                try {
                    n.put("state", state);
                    n.put("doneAt", System.currentTimeMillis());
                } catch (JSONException ignored) {
                    // nada a fazer
                }
            }
            out.put(n);
        }
        save(c, out);
    }

    /** O app avisa ate que ponto ja enviou ao PC; quando termina, a nota sai daqui. */
    static synchronized void ack(Context c, String id, int phase) {
        JSONArray a = load(c);
        JSONArray out = new JSONArray();
        for (int i = 0; i < a.length(); i++) {
            JSONObject n = a.optJSONObject(i);
            if (n == null) continue;
            if (id.equals(n.optString("id"))) {
                if (phase >= 4) {
                    cancelNotification(c, n.optInt("nid", 6000));
                    continue;
                }
                try {
                    n.put("phase", phase);
                } catch (JSONException ignored) {
                    // nada a fazer
                }
            }
            out.put(n);
        }
        save(c, out);
    }

    /** Mostra de novo as notas ainda ativas (depois de reiniciar o celular ou de deslizar para fora). */
    static void repostActive(Context c) {
        JSONArray a = load(c);
        for (int i = 0; i < a.length(); i++) {
            JSONObject n = a.optJSONObject(i);
            if (n != null && "active".equals(n.optString("state"))) post(c, n);
        }
    }

    private static void cancelNotification(Context c, int nid) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) nm.cancel(nid);
    }

    static void post(Context c, JSONObject n) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel(CHANNEL, "Foco rápido", NotificationManager.IMPORTANCE_LOW);
            ch.setDescription("Coisas para fazer agora, fixas até você concluir ou cancelar");
            nm.createNotificationChannel(ch);
        }
        String id = n.optString("id");
        int nid = n.optInt("nid", 6000);
        String text = n.optString("text");
        NotificationCompat.Builder b = new NotificationCompat.Builder(c, CHANNEL)
                .setSmallIcon(R.drawable.ic_tile_focus)
                .setContentTitle("Foco agora")
                .setContentText(text)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(text))
                .setOngoing(true)
                .setOnlyAlertOnce(true)
                .setShowWhen(false)
                .setPriority(NotificationCompat.PRIORITY_LOW)
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .addAction(0, "Concluído", action(c, ACTION_DONE, id, nid * 2))
                .addAction(0, "Cancelar", action(c, ACTION_CANCEL, id, nid * 2 + 1));
        try {
            nm.notify(nid, b.build());
        } catch (SecurityException ignored) {
            // sem permissao de notificacao
        }
    }

    private static PendingIntent action(Context c, String action, String id, int code) {
        Intent i = new Intent(c, FocusNoteReceiver.class);
        i.setAction(action);
        i.putExtra("id", id);
        return PendingIntent.getBroadcast(c, code, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }
}
