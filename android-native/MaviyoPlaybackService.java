package com.rijullabs.maviyo;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.media.MediaMetadata;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;

public class MaviyoPlaybackService extends Service {
    static final String ACTION_UPDATE = "com.rijullabs.maviyo.UPDATE";
    static final String ACTION_PLAY = "com.rijullabs.maviyo.PLAY";
    static final String ACTION_PAUSE = "com.rijullabs.maviyo.PAUSE";
    static final String ACTION_NEXT = "com.rijullabs.maviyo.NEXT";
    static final String ACTION_PREVIOUS = "com.rijullabs.maviyo.PREVIOUS";
    static final String ACTION_STOP = "com.rijullabs.maviyo.STOP";
    private static final String CHANNEL_ID = "maviyo_music_playback";
    private static final int NOTIFICATION_ID = 4102;

    private MediaSession mediaSession;
    private PowerManager.WakeLock playbackWakeLock;
    private String title = "Maviyo Music";
    private String artist = "";
    private boolean playing = false;
    private long positionMs = 0L;
    private long durationMs = 0L;

    @Override
    public void onCreate() {
        super.onCreate();
        createNotificationChannel();
        mediaSession = new MediaSession(this, "Maviyo Music");
        mediaSession.setFlags(MediaSession.FLAG_HANDLES_MEDIA_BUTTONS | MediaSession.FLAG_HANDLES_TRANSPORT_CONTROLS);
        mediaSession.setCallback(new MediaSession.Callback() {
            @Override public void onPlay() { playing = true; sendMediaAction("play"); refreshNotification(); }
            @Override public void onPause() { playing = false; sendMediaAction("pause"); refreshNotification(); }
            @Override public void onSkipToNext() { sendMediaAction("next"); }
            @Override public void onSkipToPrevious() { sendMediaAction("previous"); }
            @Override public void onSeekTo(long position) { positionMs = Math.max(0L, position); sendMediaAction("seek", positionMs); refreshNotification(); }
        });
        mediaSession.setActive(true);
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        String action = intent == null ? ACTION_UPDATE : intent.getAction();

        if (ACTION_STOP.equals(action)) {
            stopForeground(true);
            stopSelf();
            return START_NOT_STICKY;
        }
        if (intent != null) {
            if (intent.hasExtra("title")) title = intent.getStringExtra("title");
            if (intent.hasExtra("artist")) artist = intent.getStringExtra("artist");
            if (intent.hasExtra("playing")) playing = intent.getBooleanExtra("playing", false);
            if (intent.hasExtra("position")) positionMs = Math.max(0L, intent.getLongExtra("position", 0L));
            if (intent.hasExtra("duration")) durationMs = Math.max(0L, intent.getLongExtra("duration", 0L));
        }

        if (ACTION_PLAY.equals(action)) {
            playing = true;
            sendMediaAction("play");
        } else if (ACTION_PAUSE.equals(action)) {
            playing = false;
            sendMediaAction("pause");
        } else if (ACTION_NEXT.equals(action)) {
            sendMediaAction("next");
        } else if (ACTION_PREVIOUS.equals(action)) {
            sendMediaAction("previous");
        }

        refreshNotification();
        return START_STICKY;
    }

    private void refreshNotification() {
        if (mediaSession == null) return;
        updatePlaybackWakeLock();
        mediaSession.setMetadata(new MediaMetadata.Builder()
            .putString(MediaMetadata.METADATA_KEY_TITLE, title)
            .putString(MediaMetadata.METADATA_KEY_ARTIST, artist)
            .putString(MediaMetadata.METADATA_KEY_ALBUM, "Maviyo Music")
            .putLong(MediaMetadata.METADATA_KEY_DURATION, durationMs)
            .build());
        long transportActions = PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE |
            PlaybackState.ACTION_PLAY_PAUSE | PlaybackState.ACTION_SKIP_TO_NEXT |
            PlaybackState.ACTION_SKIP_TO_PREVIOUS | PlaybackState.ACTION_SEEK_TO;
        mediaSession.setPlaybackState(new PlaybackState.Builder()
            .setActions(transportActions)
            .setState(playing ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED, positionMs,
                playing ? 1.0f : 0.0f)
            .build());

        Notification notification = buildNotification();
        if (Build.VERSION.SDK_INT >= 29) {
            startForeground(NOTIFICATION_ID, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
        } else {
            startForeground(NOTIFICATION_ID, notification);
        }
    }

    private void updatePlaybackWakeLock() {
        if (playing) {
            if (playbackWakeLock == null) {
                PowerManager powerManager = (PowerManager) getSystemService(POWER_SERVICE);
                if (powerManager != null) {
                    playbackWakeLock = powerManager.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK,
                        "MaviyoMusic:Playback");
                    playbackWakeLock.setReferenceCounted(false);
                }
            }
            if (playbackWakeLock != null && !playbackWakeLock.isHeld()) {
                playbackWakeLock.acquire(4L * 60L * 60L * 1000L);
            }
        } else if (playbackWakeLock != null && playbackWakeLock.isHeld()) {
            playbackWakeLock.release();
        }
    }

    private Notification buildNotification() {
        Notification.Builder builder = Build.VERSION.SDK_INT >= 26
            ? new Notification.Builder(this, CHANNEL_ID)
            : new Notification.Builder(this);
        builder.setSmallIcon(android.R.drawable.ic_media_play)
            .setContentTitle(title)
            .setContentText(artist.isEmpty() ? "Maviyo Music" : artist)
            .setCategory(Notification.CATEGORY_TRANSPORT)
            .setVisibility(Notification.VISIBILITY_PUBLIC)
            .setOnlyAlertOnce(true)
            .setOngoing(playing)
            .setContentIntent(openAppIntent())
            .addAction(action(android.R.drawable.ic_media_previous, "Previous", ACTION_PREVIOUS, 1))
            .addAction(action(playing ? android.R.drawable.ic_media_pause : android.R.drawable.ic_media_play,
                playing ? "Pause" : "Play", playing ? ACTION_PAUSE : ACTION_PLAY, 2))
            .addAction(action(android.R.drawable.ic_media_next, "Next", ACTION_NEXT, 3))
            .setStyle(new Notification.MediaStyle()
                .setMediaSession(mediaSession.getSessionToken())
                .setShowActionsInCompactView(0, 1, 2));
        return builder.build();
    }

    private Notification.Action action(int icon, String label, String action, int requestCode) {
        Intent intent = new Intent(this, MaviyoPlaybackService.class);
        intent.setAction(action);
        PendingIntent pending = PendingIntent.getService(this, requestCode, intent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        return new Notification.Action.Builder(icon, label, pending).build();
    }

    private PendingIntent openAppIntent() {
        Intent launch = getPackageManager().getLaunchIntentForPackage(getPackageName());
        if (launch == null) return null;
        return PendingIntent.getActivity(this, 0, launch,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private void sendMediaAction(String action) {
        Intent event = new Intent(MaviyoPlaybackPlugin.ACTION_MEDIA_EVENT);
        event.setPackage(getPackageName());
        event.putExtra("action", action);
        sendBroadcast(event);
    }

    private void sendMediaAction(String action, long position) {
        Intent event = new Intent(MaviyoPlaybackPlugin.ACTION_MEDIA_EVENT);
        event.setPackage(getPackageName());
        event.putExtra("action", action);
        event.putExtra("position", position);
        sendBroadcast(event);
    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel channel = new NotificationChannel(CHANNEL_ID, "Music playback",
                NotificationManager.IMPORTANCE_LOW);
            channel.setDescription("Playback status and media controls for Maviyo Music.");
            NotificationManager manager = getSystemService(NotificationManager.class);
            if (manager != null) manager.createNotificationChannel(channel);
        }
    }

    @Override
    public void onDestroy() {
        if (playbackWakeLock != null && playbackWakeLock.isHeld()) playbackWakeLock.release();
        if (mediaSession != null) {
            mediaSession.setActive(false);
            mediaSession.release();
            mediaSession = null;
        }
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) { return null; }
}