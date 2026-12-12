import { useEffect, useRef, useState } from 'react';
import {
  Clock,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Video,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function VideoPlayer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [videoAvailable, setVideoAvailable] = useState<boolean | null>(null);
  const [showPendingNotice, setShowPendingNotice] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoRatio, setVideoRatio] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    let active = true;
    const checkVideo = async () => {
      try {
        const res = await fetch(PERSONAL_INFO.assets.video, { method: 'HEAD' });
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        if (!active) return;
        if (res.ok && !contentType.includes('text/html')) {
          setVideoAvailable(true);
        } else {
          setVideoAvailable(false);
        }
      } catch {
        if (active) setVideoAvailable(false);
      }
    };
    checkVideo();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const togglePlay = async () => {
    if (!videoAvailable) {
      setShowPendingNotice(true);
      return;
    }
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const handleVolumeChange = (value: number) => {
    setVolume(value);
    const muted = value === 0;
    setIsMuted(muted);
    if (videoRef.current) {
      videoRef.current.volume = value;
      videoRef.current.muted = muted;
    }
  };

  const handleSeek = (value: number) => {
    setCurrentTime(value);
    if (videoRef.current) {
      videoRef.current.currentTime = value;
    }
  };

  const toggleFullscreen = async () => {
    const target = containerRef.current;
    if (!target) return;
    try {
      if (!document.fullscreenElement) {
        await target.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen API unavailable in current context
    }
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      ref={containerRef}
      className="group relative overflow-hidden rounded-3xl border border-paper-300 bg-white/95 p-3 shadow-studio backdrop-blur-xl transition-all dark:border-white/10 dark:bg-charcoal-850/90 dark:shadow-2xl dark:shadow-black/40"
    >
      {/* Subtle architectural wood inlay strip */}
      <div className="mb-2.5 h-1 w-full rounded-full oak-trim opacity-85" aria-hidden="true" />

      {/* Header bar */}
      <div className="mb-3 flex items-center justify-between px-2">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-wood-400/15 text-wood-600 dark:text-wood-300">
            <Video className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="font-display text-sm font-bold text-zinc-900 dark:text-white">
              {PERSONAL_INFO.videoTitle}
            </p>
            <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              Presentación personal
            </p>
          </div>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider ${
            videoAvailable
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              : 'border border-paper-300 bg-paper-100 text-zinc-700 dark:border-white/10 dark:bg-charcoal-800 dark:text-wood-200'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              videoAvailable ? 'bg-emerald-500 animate-pulse' : 'bg-wood-500 dark:bg-wood-300'
            }`}
          />
          {videoAvailable ? 'Disponible' : 'Pendiente'}
        </span>
      </div>

      {/* Video / Cover viewport */}
      <div
        style={videoAvailable && videoRatio ? { aspectRatio: videoRatio } : undefined}
        className={`relative w-full overflow-hidden rounded-2xl border border-paper-200 bg-charcoal-950 dark:border-white/10 ${
          videoAvailable && videoRatio
            ? 'max-h-[360px]'
            : 'aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]'
        }`}
      >
        {videoAvailable ? (
          <video
            ref={videoRef}
            src={PERSONAL_INFO.assets.video}
            poster={PERSONAL_INFO.assets.photo}
            preload="metadata"
            playsInline
            onClick={togglePlay}
            onTimeUpdate={() => {
              if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
            }}
            onLoadedMetadata={() => {
              const vid = videoRef.current;
              if (vid) {
                setDuration(vid.duration);
                if (vid.videoWidth > 0 && vid.videoHeight > 0) {
                  setVideoRatio(`${vid.videoWidth} / ${vid.videoHeight}`);
                }
              }
            }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            onError={() => setVideoAvailable(false)}
            className="h-full w-full cursor-pointer object-contain"
          />
        ) : (
          <img
            src={PERSONAL_INFO.assets.photo}
            alt={`Portada de presentación de ${PERSONAL_INFO.fullName}`}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
          />
        )}

        {/* Warm architectural vignette (hidden during active playback) */}
        {(!isPlaying || !videoAvailable) && (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-950/75 via-charcoal-950/15 to-transparent" />
        )}

        {/* Center play overlay */}
        {(!isPlaying || !videoAvailable) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={
                videoAvailable
                  ? 'Reproducir vídeo de presentación'
                  : 'Información sobre el vídeo de presentación'
              }
              className="wood-grain relative flex h-16 w-16 items-center justify-center rounded-full border border-white/40 text-white shadow-wood-sm transition-all hover:scale-105 focus:outline-none focus:ring-4 focus:ring-wood-300/40"
            >
              <Play className="ml-1 h-7 w-7 fill-white" />
            </button>

            {!videoAvailable && (
              <div className="mt-4 max-w-xs rounded-xl border border-white/20 bg-charcoal-950/80 px-3.5 py-2.5 backdrop-blur-md">
                <p className="flex items-center justify-center gap-1.5 text-xs font-semibold text-white">
                  <Clock className="h-3.5 w-3.5 text-wood-300" />
                  Vídeo pendiente de incorporarse
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-zinc-300">
                  {showPendingNotice
                    ? 'Cuando añadas el archivo presentacion.mp4 en public/assets/, se reproducirá aquí automáticamente.'
                    : 'Archivo esperado: public/assets/presentacion.mp4'}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Custom Player Controls Bar */}
      <div className="mt-3 rounded-2xl border border-paper-300/80 bg-paper-100/90 px-3.5 py-2.5 dark:border-white/10 dark:bg-charcoal-900/90">
        {/* Progress bar */}
        <div className="mb-2 flex items-center gap-2.5">
          <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            {formatTime(currentTime)}
          </span>
          <div className="relative flex flex-1 items-center">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-paper-300 dark:bg-white/15">
              <div
                className="h-full rounded-full bg-gradient-to-r from-wood-600 to-wood-400 transition-all duration-100"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <input
              type="range"
              min={0}
              max={duration || 60}
              step={0.1}
              value={currentTime}
              disabled={!videoAvailable}
              onChange={(e) => handleSeek(Number(e.target.value))}
              aria-label="Progreso del vídeo"
              className="video-range absolute inset-0 h-full w-full opacity-0 disabled:cursor-not-allowed"
            />
          </div>
          <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            {duration > 0 ? formatTime(duration) : '1:00'}
          </span>
        </div>

        {/* Control buttons */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pausar vídeo' : 'Reproducir vídeo'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-white transition-colors hover:bg-wood-600 focus:outline-none focus:ring-2 focus:ring-wood-400/50 dark:bg-wood-500 dark:hover:bg-wood-400"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="ml-0.5 h-4 w-4" />
              )}
            </button>

            {/* Volume control */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-paper-200 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                aria-label="Control de volumen"
                className="video-range h-1.5 w-16 sm:w-20 rounded-full bg-paper-300 accent-wood-500 dark:bg-white/15"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-paper-200 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
