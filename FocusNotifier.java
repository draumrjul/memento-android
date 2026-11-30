package com.memento.mobile;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;

import androidx.core.app.NotificationCompat;

import java.util.List;

/**
 * The "Focus" reminder in the notification panel: what you need to focus on,
 * always there when you pull the top bar down (and on the lock screen).
 */
final class FocusNotifier {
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
