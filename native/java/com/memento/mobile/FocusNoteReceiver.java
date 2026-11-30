package com.memento.mobile;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Botoes Concluido e Cancelar da notificacao de Foco rapido. */
public class FocusNoteReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        if (i == null) return;
        String action = i.getAction();
        String id = i.getStringExtra("id");
        if (action == null || id == null) return;
        if (FocusNote.ACTION_DONE.equals(action)) FocusNote.finish(c, id, "done");
        else if (FocusNote.ACTION_CANCEL.equals(action)) FocusNote.finish(c, id, "cancelled");
    }
}
