package com.memento.mobile;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.media.AudioAttributes;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Build;

import androidx.core.app.NotificationCompat;

import java.util.Calendar;

/**
 * Acordar:
 *  1) No horario escolhido aparece, em silencio, a notificacao "Acordar?" com tres botoes:
 *     Hoje nao / Acordei / Esperar X min.
 *  2) "Acordei" liga o modo de levantar: vibra (e toca um som fofo, se voce quiser) de N em N minutos
 *     ate voce tocar em "Levantei".
 */
public class WakeReceiver extends BroadcastReceiver {
    static final String A_PROMPT = "com.memento.mobile.WAKE_PROMPT";
    static final String A_SKIP = "com.memento.mobile.WAKE_SKIP";
    static final String A_AWAKE = "com.memento.mobile.WAKE_AWAKE";
    static final String A_SNOOZE = "com.memento.mobile.WAKE_SNOOZE";
    static final String A_STOP = "com.memento.mobile.WAKE_STOP";
    static final String A_BUZZ = "com.memento.mobile.WAKE_BUZZ";

    private static final String CH_PROMPT = "memento_wake_prompt_v1";
    private static final String CH_ONGOING = "memento_wake_ongoing_v1";
    private static final String CH_BUZZ_VIB = "memento_wake_buzz_vib_v1";
    private static final String CH_BUZZ_SND = "memento_wake_buzz_snd_v1";
    private static final int ID_PROMPT = 4301;
    private static final int ID_ONGOING = 4302;
    private static final int ID_BUZZ = 4303;
    private static final String PREFS = "memento_wake";
    private static final long[] STRONG = new long[]{0, 500, 200, 500, 200, 600};
    private static final long MAX_AWAKE_MS = 8L * 60L * 60L * 1000L;

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    // ---------------------------------------------------------------- configuracao

    static void configure(Context c, boolean enabled, int hour, int min, int interval, int snooze, boolean sound) {
        prefs(c).edit().putBoolean("enabled", enabled).putInt("hour", hour).putInt("min", min)
                .putInt("interval", interval).putInt("snooze", snooze).putBoolean("sound", sound).apply();
        cancelAlarm(c, 21, A_PROMPT);
        if (enabled) scheduleDaily(c);
        else prefs(c).edit().remove("nextPrompt").apply();
    }

    static void scheduleDaily(Context c) {
        SharedPreferences p = prefs(c);
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.HOUR_OF_DAY, p.getInt("hour", 8));
        cal.set(Calendar.MINUTE, p.getInt("min", 0));
        cal.set(Calendar.SECOND, 0);
        cal.set(Calendar.MILLISECOND, 0);
        if (cal.getTimeInMillis() <= System.currentTimeMillis() + 1000L) cal.add(Calendar.DAY_OF_YEAR, 1);
        long at = cal.getTimeInMillis();
        p.edit().putLong("nextPrompt", at).apply();
        setAlarm(c, 21, A_PROMPT, at, true);
    }

    /** Depois de reiniciar o celular. */
    static void restore(Context c) {
        SharedPreferences p = prefs(c);
        if (p.getBoolean("enabled", false)) scheduleDaily(c);
        if (p.getInt("mode", 0) == 2) {
            showOngoing(c);
            long at = Math.max(p.getLong("nextBuzz", 0L), System.currentTimeMillis() + 60000L);
            p.edit().putLong("nextBuzz", at).apply();
            setAlarm(c, 23, A_BUZZ, at, false);
        }
    }

    // ---------------------------------------------------------------- acoes

    /** "Acordei": comeca a vibrar de N em N minutos ate "Levantei". */
    static void startAwake(Context c) {
        SharedPreferences p = prefs(c);
        cancelNotification(c, ID_PROMPT);
        cancelAlarm(c, 22, A_PROMPT);
        long now = System.currentTimeMillis();
        long at = now + p.getInt("interval", 10) * 60000L;
        p.edit().putInt("mode", 2).putLong("buzzStart", now).putLong("nextBuzz", at).apply();
        showOngoing(c);
        setAlarm(c, 23, A_BUZZ, at, false);
    }

    /** "Levantei". */
    static void stopAwake(Context c) {
        cancelAlarm(c, 23, A_BUZZ);
        cancelNotification(c, ID_ONGOING);
        cancelNotification(c, ID_BUZZ);
        cancelNotification(c, ID_PROMPT);
        prefs(c).edit().putInt("mode", 0).remove("nextBuzz").apply();
    }

    /** "Hoje nao". */
    static void skipToday(Context c) {
        cancelNotification(c, ID_PROMPT);
        cancelAlarm(c, 22, A_PROMPT);
    }

    /** "Esperar X min". */
    static void snooze(Context c) {
        cancelNotification(c, ID_PROMPT);
        long at = System.currentTimeMillis() + prefs(c).getInt("snooze", 10) * 60000L;
        setAlarm(c, 22, A_PROMPT, at, false);
    }

    @Override
    public void onReceive(Context ctx, Intent intent) {
        String action = intent == null ? null : intent.getAction();
        if (action == null) return;
        SharedPreferences p = prefs(ctx);
        if (A_PROMPT.equals(action)) {
            if (p.getInt("mode", 0) != 2) showPrompt(ctx);
            if (intent.getBooleanExtra("daily", false) && p.getBoolean("enabled", false)) scheduleDaily(ctx);
        } else if (A_SKIP.equals(action)) {
            skipToday(ctx);
        } else if (A_AWAKE.equals(action)) {
            startAwake(ctx);
        } else if (A_SNOOZE.equals(action)) {
            snooze(ctx);
        } else if (A_STOP.equals(action)) {
            stopAwake(ctx);
        } else if (A_BUZZ.equals(action)) {
            if (p.getInt("mode", 0) != 2) return;
            long now = System.currentTimeMillis();
            if (now - p.getLong("buzzStart", now) > MAX_AWAKE_MS) {
                stopAwake(ctx);
                return;
            }
            buzz(ctx);
            long at = now + p.getInt("interval", 10) * 60000L;
            p.edit().putLong("nextBuzz", at).apply();
            setAlarm(ctx, 23, A_BUZZ, at, false);
        }
    }

    // ---------------------------------------------------------------- notificacoes

    private static void showPrompt(Context c) {
        ensureChannels(c);
        int snooze = prefs(c).getInt("snooze", 10);
        NotificationCompat.Builder b = base(c, CH_PROMPT, "Acordar?", "Bom dia! Já acordou?")
                .setPriority(NotificationCompat.PRIORITY_LOW)
                .setOngoing(true)
                .setOnlyAlertOnce(true)
                .addAction(0, "Hoje não", pending(c, A_SKIP, 31, false))
                .addAction(0, "Acordei", pending(c, A_AWAKE, 32, false))
                .addAction(0, "Esperar " + snooze + " min", pending(c, A_SNOOZE, 33, false));
        post(c, ID_PROMPT, b);
    }

    private static void showOngoing(Context c) {
        ensureChannels(c);
        int interval = prefs(c).getInt("interval", 10);
        NotificationCompat.Builder b = base(c, CH_ONGOING, "Hora de sair da cama",
                "Vou vibrar a cada " + interval + " min até você levantar.")
                .setPriority(NotificationCompat.PRIORITY_LOW)
                .setOngoing(true)
                .setOnlyAlertOnce(true)
                .addAction(0, "Levantei", pending(c, A_STOP, 34, false));
        post(c, ID_ONGOING, b);
    }

    private static void buzz(Context c) {
        ensureChannels(c);
        boolean sound = prefs(c).getBoolean("sound", true);
        NotificationCompat.Builder b = base(c, sound ? CH_BUZZ_SND : CH_BUZZ_VIB, "Hora de levantar!",
                "Toque em Levantei quando estiver de pé.")
                .setPriority(NotificationCompat.PRIORITY_HIGH)
                .setCategory(NotificationCompat.CATEGORY_ALARM)
                .setOngoing(true)
                .setVibrate(STRONG)
                .addAction(0, "Levantei", pending(c, A_STOP, 34, false));
        if (sound) {
            b.setSound(Uri.parse("android.resource://" + c.getPackageName() + "/" + R.raw.cute_chime), AudioManager.STREAM_ALARM);
        }
        post(c, ID_BUZZ, b);
    }

    private static NotificationCompat.Builder base(Context c, String channel, String title, String text) {
        return new NotificationCompat.Builder(c, channel)
                .setSmallIcon(R.drawable.ic_tile_wake)
                .setContentTitle(title)
                .setContentText(text)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(text))
                .setShowWhen(true)
                .setVisibility(NotificationCompat.VISIBILITY_PUBLIC);
    }

    private static void post(Context c, int id, NotificationCompat.Builder b) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        try {
            nm.notify(id, b.build());
        } catch (SecurityException ignored) {
            // sem permissao de notificacao
        }
    }

    private static void cancelNotification(Context c, int id) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) nm.cancel(id);
    }

    private static void ensureChannels(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;

        NotificationChannel prompt = new NotificationChannel(CH_PROMPT, "Acordar? (silencioso)", NotificationManager.IMPORTANCE_LOW);
        prompt.setDescription("Pergunta em silêncio se você já acordou");
        prompt.setSound(null, null);
        prompt.enableVibration(false);
        nm.createNotificationChannel(prompt);

        NotificationChannel ongoing = new NotificationChannel(CH_ONGOING, "Modo levantar", NotificationManager.IMPORTANCE_LOW);
        ongoing.setSound(null, null);
        ongoing.enableVibration(false);
        nm.createNotificationChannel(ongoing);

        NotificationChannel vib = new NotificationChannel(CH_BUZZ_VIB, "Levantar (vibração)", NotificationManager.IMPORTANCE_HIGH);
        vib.setDescription("Vibra de tempos em tempos até você levantar");
        vib.setSound(null, null);
        vib.enableVibration(true);
        vib.setVibrationPattern(STRONG);
        vib.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        nm.createNotificationChannel(vib);

        NotificationChannel snd = new NotificationChannel(CH_BUZZ_SND, "Levantar (vibração e som fofo)", NotificationManager.IMPORTANCE_HIGH);
        snd.setDescription("Vibra e toca um som fofo até você levantar");
        AudioAttributes aa = new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_ALARM)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build();
        snd.setSound(Uri.parse("android.resource://" + c.getPackageName() + "/" + R.raw.cute_chime), aa);
        snd.enableVibration(true);
        snd.setVibrationPattern(STRONG);
        snd.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        nm.createNotificationChannel(snd);
    }

    // ---------------------------------------------------------------- alarmes

    private static PendingIntent pending(Context c, String action, int code, boolean daily) {
        Intent i = new Intent(c, WakeReceiver.class);
        i.setAction(action);
        i.putExtra("daily", daily);
        return PendingIntent.getBroadcast(c, code, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static void cancelAlarm(Context c, int code, String action) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am != null) am.cancel(pending(c, action, code, false));
    }

    private static void setAlarm(Context c, int code, String action, long at, boolean daily) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        PendingIntent pi = pending(c, action, code, daily);
        try {
            if (Build.VERSION.SDK_INT >= 31 && !am.canScheduleExactAlarms()) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
            } else if (Build.VERSION.SDK_INT >= 23) {
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
            } else {
                am.setExact(AlarmManager.RTC_WAKEUP, at, pi);
            }
        } catch (SecurityException e) {
            am.set(AlarmManager.RTC_WAKEUP, at, pi);
        }
    }
}
