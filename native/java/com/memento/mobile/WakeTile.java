package com.memento.mobile;

import android.os.Build;
import android.service.quicksettings.Tile;
import android.service.quicksettings.TileService;

/** Botao "Acordar" no painel: toque para ligar o modo levantar; toque de novo (Levantei) para parar. */
public class WakeTile extends TileService {
    private void refresh() {
        Tile tile = getQsTile();
        if (tile == null) return;
        boolean awake = WakeReceiver.prefs(this).getInt("mode", 0) == 2;
        tile.setState(awake ? Tile.STATE_ACTIVE : Tile.STATE_INACTIVE);
        tile.setLabel(awake ? "Levantei" : "Acordei");
        if (Build.VERSION.SDK_INT >= 29) tile.setSubtitle(awake ? "avisando até levantar" : "toque ao acordar");
        tile.updateTile();
    }

    @Override
    public void onStartListening() {
        refresh();
    }

    @Override
    public void onClick() {
        unlockAndRun(new Runnable() {
            @Override
            public void run() {
                if (WakeReceiver.prefs(WakeTile.this).getInt("mode", 0) == 2) WakeReceiver.stopAwake(WakeTile.this);
                else WakeReceiver.startAwake(WakeTile.this);
                refresh();
            }
        });
    }
}
