package com.memento.mobile;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Depois de reiniciar o celular (ou atualizar o app): volta a agendar o Acordar e mostra as notas de foco. */
public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        WakeReceiver.restore(c);
        FocusNote.repostActive(c);
    }
}
