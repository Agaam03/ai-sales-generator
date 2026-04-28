"use client";

import { useRef, useEffect, useCallback } from "react";
import {
  Star,
  ArrowUp,
  Paperclip,
  Mic,
  Search,
  Sparkles,
} from "lucide-react";

/* ─── Video Background with custom JS fade ─── */
function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const opacityRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const fadingOutRef = useRef(false);

  const cancelAnim = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const fadeTo = useCallback(
    (target: number, durationMs: number, onDone?: () => void) => {
      cancelAnim();
      const start = opacityRef.current;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        const current = start + (target - start) * progress;
        opacityRef.current = current;
        if (videoRef.current) {
          videoRef.current.style.opacity = String(current);
        }
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
          onDone?.();
        }
      };

      rafRef.current = requestAnimationFrame(step);
    },
    [cancelAnim]
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlay = () => {
      fadingOutRef.current = false;
      fadeTo(1, 250);
    };

    const handleTimeUpdate = () => {
      if (!video || fadingOutRef.current) return;
      const remaining = video.duration - video.currentTime;
      if (remaining <= 0.55) {
        fadingOutRef.current = true;
        fadeTo(0, 250);
      }
    };

    const handleEnded = () => {
      cancelAnim();
      opacityRef.current = 0;
      if (video) video.style.opacity = "0";
      setTimeout(() => {
        if (video) {
          video.currentTime = 0;
          video.play();
        }
      }, 100);
    };

    video.addEventListener("play", handlePlay);
    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("ended", handleEnded);

    return () => {
      cancelAnim();
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("ended", handleEnded);
    };
  }, [fadeTo, cancelAnim]);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      playsInline
      className="absolute inset-0 w-full h-full object-cover z-0"
      style={{ opacity: 0 }}
    >
      <source src="/assets/hero.mp4" type="video/mp4" />
    </video>
  );
}

/* ─── Hero Section ─── */
export function Hero() {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#E5EEE4]">
      <VideoBackground />

      {/* Content Layer */}
      <div className="relative z-10 w-full max-w-9xl mx-auto px-6 md:px-[120px] flex flex-col items-center text-center mt-[-50px]">
        {/* Badge */}
        <div className="flex items-center gap-2 mb-9 rounded-full shadow-sm overflow-hidden">
          <span className="flex items-center gap-1.5 bg-[#0e1311] text-white text-[13px] font-medium px-3.5 py-1.5 rounded-full">
            <Star className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400" />
            New
          </span>
          <span
            className="text-[14px] text-[#0e1311] bg-white px-4 py-1.5 rounded-full"
            style={{ fontFamily: "var(--font-inter), sans-serif" }}
          >
            Discover what&apos;s possible
          </span>
        </div>

        {/* Headline */}
        <h1
          className="text-[clamp(40px,7vw,80px)] font-bold text-[#0e1311] leading-none mb-8"
          style={{
            fontFamily: "'Fustat', sans-serif",
            letterSpacing: "-4.8px",
          }}
        >
          Generate Pages Quickly
        </h1>

        {/* Subtitle */}
        <p
          className="text-[20px] font-medium text-white mb-11 max-w-[542px]"
          style={{
            fontFamily: "'Fustat', sans-serif",
            letterSpacing: "-0.4px",
          }}
        >
          Describe your product and get a high-converting sales page right away.
          Work smarter and achieve goals effortlessly.
        </p>

      </div>
    </section>
  );
}
