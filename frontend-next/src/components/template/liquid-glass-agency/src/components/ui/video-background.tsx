import React, { useEffect, useRef } from 'react';
import Hls from 'hls.js';
import { cn } from '../../lib/utils';

interface VideoBackgroundProps {
  src: string;
  className?: string;
  poster?: string;
  isDesaturated?: boolean;
}

export function VideoBackground({ src, className, poster, isDesaturated }: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (src.endsWith('.m3u8')) {
      // HLS Support
      if (Hls.isSupported()) {
        const hls = new Hls({
          startLevel: -1,
          capLevelToPlayerSize: true,
        });
        hls.loadSource(src);
        hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          video.play().catch(e => console.log('Video autoplay prevented:', e));
        });

        return () => {
          hls.destroy();
        };
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = src;
        video.addEventListener('loadedmetadata', () => {
          video.play().catch(e => console.log('Video autoplay prevented:', e));
        });
      }
    } else {
      // MP4 Support
      video.src = src;
      video.play().catch(e => console.log('Video autoplay prevented:', e));
    }
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={cn(
        "absolute inset-0 w-full h-full object-cover z-0 pointer-events-none",
        isDesaturated && "saturate-0",
        className
      )}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
    />
  );
}
