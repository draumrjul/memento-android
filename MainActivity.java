package com.memento.mobile;

import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(MementoPlugin.class);
        super.onCreate(savedInstanceState);
        handle(getIntent());
        // Android 13+ asks before showing the Focus reminder in the notification panel.
        if (Build.VERSION.SDK_INT >= 33
                && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 7001);
        }
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handle(intent);
        // The app is already open: tell the page to pick the text up.
        if (getBridge() != null) getBridge().triggerWindowJSEvent("mementolaunch");
    }

    /** memento://add (widget, tile, icon shortcut) or text shared from another app. */
    private void handle(Intent i) {
        if (i == null) return;
        String action = i.getAction();
        if (Intent.ACTION_SEND.equals(action)) {
            String subject = i.getStringExtra(Intent.EXTRA_SUBJECT);
            String text = i.getStringExtra(Intent.EXTRA_TEXT);
            StringBuilder b = new StringBuilder();
            if (subject != null && !subject.isEmpty()) b.append(subject);
            if (text != null && !text.isEmpty()) {
                if (b.length() > 0) b.append("\n");
                b.append(text);
            }
            MementoPlugin.pending = b.toString();
        } else if (Intent.ACTION_VIEW.equals(action)) {
            Uri data = i.getData();
            if (data != null && "memento".equals(data.getScheme())) {
                String t = data.getQueryParameter("text");
                MementoPlugin.pending = t == null ? "" : t;
            }
        }
    }
}
