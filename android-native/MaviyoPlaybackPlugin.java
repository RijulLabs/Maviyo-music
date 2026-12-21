package com.rijullabs.maviyo;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.os.Build;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "MaviyoPlayback")
public class MaviyoPlaybackPlugin extends Plugin {
    public static final String ACTION_MEDIA_EVENT = "com.rijullabs.maviyo.MEDIA_EVENT";
    private BroadcastReceiver actionReceiver;

    @Override
    public void load() {
        super.load();
        actionReceiver = new BroadcastReceiver() {
            @Override
            public void onReceive(Context context, Intent intent) {
                JSObject data = new JSObject();
                data.put("action", intent.getStringExtra("action"));
                data.put("position", intent.getLongExtra("position", 0L));
                notifyListeners("mediaAction", data);
            }
        };
        IntentFilter filter = new IntentFilter(ACTION_MEDIA_EVENT);
        if (Build.VERSION.SDK_INT >= 33) {
            getContext().registerReceiver(actionReceiver, filter, Context.RECEIVER_NOT_EXPORTED);
        } else {
            getContext().registerReceiver(actionReceiver, filter);
        }
    }

    @PluginMethod
    public void update(PluginCall call) {
        Intent intent = new Intent(getContext(), MaviyoPlaybackService.class);
        intent.setAction(MaviyoPlaybackService.ACTION_UPDATE);
        intent.putExtra("title", call.getString("title", "Maviyo Music"));
        intent.putExtra("artist", call.getString("artist", ""));
        intent.putExtra("playing", call.getBoolean("playing", true));
        intent.putExtra("position", call.getData().optLong("position", 0L));
        intent.putExtra("duration", call.getData().optLong("duration", 0L));
        startService(intent, call);
    }

    @PluginMethod
    public void stop(PluginCall call) {
        getContext().stopService(new Intent(getContext(), MaviyoPlaybackService.class));
        call.resolve();
    }

    private void startService(Intent intent, PluginCall call) {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                getContext().startForegroundService(intent);
            } else {
                getContext().startService(intent);
            }
            call.resolve();
        } catch (Exception error) {
            call.reject("Could not start background playback controls.", error);
        }
    }
}