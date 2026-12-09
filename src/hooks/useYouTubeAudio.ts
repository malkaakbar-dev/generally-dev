import { useCallback, useEffect, useRef, useState } from 'react';
import { YOUTUBE_TRACK_ID } from '../data/collection';

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute: () => void;
  mute: () => void;
  setVolume: (volume: number) => void;
  getVolume: () => number;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        options: {
          height: string | number;
          width: string | number;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: () => void;
            onStateChange?: (event: { data: number }) => void;
          };
        }
      ) => YTPlayer;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function useYouTubeAudio() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const fadeFrameRef = useRef<number>(0);
  const pendingPlayRef = useRef<boolean>(false);

  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const fadeVolume = useCallback(
    (from: number, to: number, durationMs: number, onComplete?: () => void) => {
      cancelAnimationFrame(fadeFrameRef.current);
      const start = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / durationMs);
        // Smooth ease-out curve
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(from + (to - from) * eased);

        try {
          playerRef.current?.setVolume(current);
        } catch {
          // Ignore if player not fully initialized
        }

        if (progress < 1) {
          fadeFrameRef.current = requestAnimationFrame(step);
        } else {
          onComplete?.();
        }
      };

      fadeFrameRef.current = requestAnimationFrame(step);
    },
    []
  );

  const triggerPlayWithFade = useCallback(() => {
    const player = playerRef.current;
    if (!player) {
      pendingPlayRef.current = true;
      setIsPlaying(true);
      return;
    }

    try {
      player.unMute();
      player.setVolume(0);
      player.playVideo();
      setIsPlaying(true);
      fadeVolume(0, 48, 3000);
    } catch {
      setIsPlaying(true);
    }
  }, [fadeVolume]);

  useEffect(() => {
    let isMounted = true;

    const initPlayer = () => {
      if (!isMounted || !containerRef.current || !window.YT?.Player || playerRef.current) {
        return;
      }

      const mountEl = document.createElement('div');
      containerRef.current.appendChild(mountEl);

      playerRef.current = new window.YT.Player(mountEl, {
        height: '1',
        width: '1',
        videoId: YOUTUBE_TRACK_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          loop: 1,
          modestbranding: 1,
          playlist: YOUTUBE_TRACK_ID,
          playsinline: 1,
          rel: 0,
          enablejsapi: 1,
        },
        events: {
          onReady: () => {
            if (!isMounted) return;
            setIsReady(true);
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              triggerPlayWithFade();
            }
          },
          onStateChange: (event) => {
            if (event.data === 0) {
              // Ensure seamless loop fallback
              try {
                playerRef.current?.playVideo();
              } catch {
                // ignore
              }
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.();
        initPlayer();
      };

      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        document.head.appendChild(script);
      }
    }

    return () => {
      isMounted = false;
      cancelAnimationFrame(fadeFrameRef.current);
      try {
        playerRef.current?.destroy();
      } catch {
        // ignore
      }
      playerRef.current = null;
    };
  }, [triggerPlayWithFade]);

  const startWithSound = useCallback(() => {
    triggerPlayWithFade();
  }, [triggerPlayWithFade]);

  const toggleSound = useCallback(() => {
    if (isPlaying) {
      setIsPlaying(false);
      const player = playerRef.current;
      if (player) {
        const currentVol = (() => {
          try {
            return player.getVolume();
          } catch {
            return 45;
          }
        })();
        fadeVolume(currentVol, 0, 420, () => {
          try {
            player.pauseVideo();
          } catch {
            // ignore
          }
        });
      }
    } else {
      triggerPlayWithFade();
    }
  }, [fadeVolume, isPlaying, triggerPlayWithFade]);

  return {
    containerRef,
    isReady,
    isPlaying,
    startWithSound,
    toggleSound,
  };
}
