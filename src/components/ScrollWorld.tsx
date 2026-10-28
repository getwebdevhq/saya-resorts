"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Compass,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { property, scrollWorldScenes, waLink, type ScrollWorldScene } from "@/lib/site";

export default function ScrollWorld() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const scenes = scrollWorldScenes;
  const N = scenes.length;

  // Jump smoothly to a specific scene index within the scroll world track
  const jumpToScene = useCallback(
    (index: number) => {
      if (!trackRef.current) return;
      const trackTop = trackRef.current.offsetTop;
      const trackHeight = trackRef.current.offsetHeight - window.innerHeight;
      const targetScroll = trackTop + (index / (N - 1)) * trackHeight;
      window.scrollTo({
        top: targetScroll,
        behavior: "smooth",
      });
    },
    [N]
  );

  // Scroll tracking and scene progress calculation
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!trackRef.current) return;
          const rect = trackRef.current.getBoundingClientRect();
          const trackHeight = trackRef.current.offsetHeight - window.innerHeight;
          const scrollDistance = -rect.top;

          if (trackHeight > 0) {
            const rawProgress = Math.max(0, Math.min(1, scrollDistance / trackHeight));
            setProgress(rawProgress);

            // Compute the active scene with fractional boundary smoothing
            const sceneFraction = rawProgress * (N - 1);
            const currentIdx = Math.round(sceneFraction);
            setActiveIdx(Math.max(0, Math.min(N - 1, currentIdx)));
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [N]);

  // Autoplay flight loop
  useEffect(() => {
    if (!isAutoPlaying) {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
      return;
    }

    autoPlayTimerRef.current = setInterval(() => {
      setActiveIdx((prev) => {
        const next = (prev + 1) % N;
        jumpToScene(next);
        return next;
      });
    }, 4500);

    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isAutoPlaying, jumpToScene, N]);

  const activeScene = scenes[activeIdx] || scenes[0];

  return (
    <section id="world" ref={containerRef} className="relative bg-forest-dark text-white">
      {/* Scroll track — provides the physical height for the scroll scrubber */}
      <div
        ref={trackRef}
        style={{ height: `${N * 125}vh` }}
        className="relative w-full"
      >
        {/* Sticky viewport stage: stays fixed in place while scrolling through the track */}
        <div className="sticky top-0 h-screen w-full overflow-hidden select-none">
          {/* Atmospheric backdrop & glowing sky */}
          <div className="absolute inset-0 z-0 bg-forest-dark">
            <div
              className="absolute inset-0 transition-opacity duration-1000 ease-out"
              style={{
                background: `radial-gradient(circle at 65% 30%, ${activeScene.accent}33 0%, rgba(14,29,21,0.95) 60%, #08110c 100%)`,
              }}
            />
            {/* Soft forest canopy vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/30 to-forest-dark/80 z-10" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(8,17,12,0.85)_100%)] z-10" />
          </div>

          {/* Drifting Golden Embers & Forest Motes (Particle Atmosphere) */}
          <div className="pointer-events-none absolute inset-0 z-15 overflow-hidden">
            {[...Array(24)].map((_, i) => (
              <span
                key={i}
                className="absolute rounded-full bg-forest-gold/40 animate-pulse"
                style={{
                  width: `${(i % 4) * 2 + 3}px`,
                  height: `${(i % 4) * 2 + 3}px`,
                  left: `${(i * 19) % 100}%`,
                  top: `${(i * 29) % 100}%`,
                  opacity: 0.15 + (i % 5) * 0.12,
                  boxShadow: `0 0 ${(i % 3) * 6 + 6}px ${activeScene.accent}`,
                  transform: `translateY(${Math.sin(progress * 10 + i) * 25}px) scale(${1 + (i % 3) * 0.3})`,
                  transition: "transform 1.2s ease-out",
                }}
              />
            ))}
          </div>

          {/* 3D Camera Flight Stage: Stack of Scene Visuals */}
          <div className="absolute inset-0 z-5">
            {scenes.map((scene, i) => {
              // Calculate distance to current scene in scroll space
              const sceneProgress = i / (N - 1);
              const dist = progress - sceneProgress;
              const absDist = Math.abs(dist);

              // Camera motion: zoom in as you enter, fly forward as you pass
              // Scale starts at 1.05 and dives up to 1.35
              const scale = 1.04 + Math.max(0, 0.28 - absDist * 0.28);
              // Slight lateral drift for natural handheld flight camera feel
              const translateX = (dist * 4).toFixed(2);
              const translateY = (dist * -3).toFixed(2);

              // Opacity curve: visible when within threshold
              const isCurrent = Math.abs(dist) < 0.28;
              const opacity = Math.max(0, Math.min(1, 1 - absDist * 3.6));

              return (
                <div
                  key={scene.id}
                  className="absolute inset-0 transition-opacity duration-700 ease-out"
                  style={{
                    opacity: opacity,
                    pointerEvents: isCurrent ? "auto" : "none",
                    zIndex: i === activeIdx ? 12 : Math.round(opacity * 10),
                  }}
                >
                  <div
                    className="relative h-full w-full will-change-transform"
                    style={{
                      transform: `translate3d(${translateX}vw, ${translateY}vh, 0) scale(${scale})`,
                      transition: "transform 0.1s cubic-bezier(0.1, 0.4, 0.2, 1)",
                    }}
                  >
                    <Image
                      src={scene.still}
                      alt={scene.title}
                      fill
                      priority={i === 0 || i === 1}
                      sizes="100vw"
                      className="object-cover object-center filter brightness-[0.72] contrast-[1.08] saturate-[1.05]"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Top World Bar HUD: Floating pill below main navbar */}
          <div className="absolute inset-x-0 top-20 z-40 flex items-center justify-between gap-3 px-4 md:top-24 md:px-12 pointer-events-none">
            {/* Tour Sub-Badge */}
            <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-forest-gold/40 bg-black/60 px-3.5 py-1.5 backdrop-blur-md shadow-soft">
              <span className="h-2 w-2 rounded-full bg-forest-gold animate-pulse" />
              <span className="font-display text-xs font-semibold tracking-wide text-white">
                3D World Flight
              </span>
              <span className="hidden sm:inline text-[0.6875rem] font-mono text-forest-gold">
                {activeScene.chapter} / 0{N}
              </span>
            </div>

            {/* Quick Scene Pill Selector on desktop */}
            <div className="pointer-events-auto hidden items-center gap-1 rounded-full border border-white/15 bg-black/60 p-1 backdrop-blur-xl shadow-lift lg:flex">
              {scenes.map((s, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => jumpToScene(idx)}
                    className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium transition-all ${
                      isActive
                        ? "bg-forest-gold text-forest-dark font-semibold shadow-soft"
                        : "text-white/70 hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    <span className="text-[0.65rem] opacity-75">{s.chapter}</span>
                    <span>{s.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tour Controls (Autoplay & Audio/Flight toggle) */}
            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                title={isAutoPlaying ? "Pause Flight" : "Autoplay Cinematic Tour"}
                className={`flex h-9 items-center gap-2 rounded-full border px-3 text-xs font-semibold backdrop-blur-md shadow-soft transition-all ${
                  isAutoPlaying
                    ? "border-forest-gold bg-forest-gold text-forest-dark font-bold shadow-[0_0_15px_#c29d59]"
                    : "border-white/20 bg-black/60 text-white hover:bg-black/80"
                }`}
              >
                {isAutoPlaying ? <Pause size={13} /> : <Play size={13} className="fill-current" />}
                <span className="hidden sm:inline">
                  {isAutoPlaying ? "Pause Flight" : "Cinematic Tour"}
                </span>
              </button>
            </div>
          </div>

          {/* Top Scrub Progress Line */}
          <div className="absolute inset-x-0 top-0 z-45 h-1 bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-forest-gold via-forest-gold-light to-forest-gold transition-[width] duration-150 ease-out"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>

          {/* Main Floating Editorial Copy Layer (The story unfolds as you fly) */}
          <div className="pointer-events-none absolute inset-0 z-30 flex items-center">
            <div className="container-page flex w-full flex-col justify-between py-24 md:flex-row md:items-end">
              {/* Left Column: Chapter Title, Eyebrow, Narrative & Tags */}
              <div className="max-w-2xl pointer-events-auto">
                {/* Chapter Counter Badge */}
                <div className="inline-flex items-center gap-3 rounded-full border border-forest-gold/40 bg-black/45 px-3.5 py-1 backdrop-blur-md">
                  <span className="text-xs font-mono font-bold tracking-widest text-forest-gold">
                    CHAPTER {activeScene.chapter} / 0{N}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-forest-gold" />
                  <span className="text-xs uppercase tracking-wider text-white/75">
                    {activeScene.label}
                  </span>
                </div>

                {/* Eyebrow */}
                <p
                  className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] transition-colors duration-500 sm:text-sm"
                  style={{ color: activeScene.accent }}
                >
                  {activeScene.eyebrow}
                </p>

                {/* Main Headline */}
                <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-white drop-shadow-lg sm:text-4xl md:text-5xl lg:text-6xl">
                  {activeScene.title}
                </h2>

                {/* Body Narrative */}
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 drop-shadow sm:text-base md:text-lg">
                  {activeScene.body}
                </p>

                {/* Feature Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {activeScene.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/20 bg-black/40 px-3.5 py-1 text-xs font-medium text-white/90 backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Call to Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  {activeScene.cta?.primary && (
                    <a
                      href={activeScene.cta.primary.href}
                      className="btn btn-gold btn-sm sm:h-12 sm:px-6 sm:text-sm"
                    >
                      <span>{activeScene.cta.primary.label}</span>
                      <ArrowUpRight size={15} className="arrow-up-right" />
                    </a>
                  )}

                  {activeScene.cta?.secondary && (
                    <a
                      href={activeScene.cta.secondary.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-glass btn-sm sm:h-12 sm:px-6 sm:text-sm"
                    >
                      <MessageCircle size={15} className="text-forest-moss" />
                      <span>{activeScene.cta.secondary.label}</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Side: Chapter Quick Card */}
              <div className="hidden lg:flex flex-col items-end gap-4 pointer-events-auto">
                <div className="rounded-2xl border border-white/15 bg-black/55 p-5 backdrop-blur-xl shadow-lift max-w-xs text-right">
                  <div className="flex items-center justify-end gap-2 text-forest-gold text-xs font-semibold uppercase tracking-wider">
                    <Compass size={14} />
                    <span>Flight Waypoint</span>
                  </div>
                  <h4 className="mt-2 font-display text-xl font-medium text-white">
                    {activeScene.label}
                  </h4>
                  <p className="mt-1 text-xs text-white/60 leading-normal">
                    {property.location} · {property.phone}
                  </p>
                  <p className="mt-2 text-[0.7rem] text-forest-gold-soft font-mono">
                    {property.email}
                  </p>
                  <div className="mt-4 flex justify-end gap-2">
                    <button
                      type="button"
                      disabled={activeIdx === 0}
                      onClick={() => jumpToScene(Math.max(0, activeIdx - 1))}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-30"
                      title="Previous Chapter"
                    >
                      <ArrowRight size={14} className="rotate-180" />
                    </button>
                    <button
                      type="button"
                      disabled={activeIdx === N - 1}
                      onClick={() => jumpToScene(Math.min(N - 1, activeIdx + 1))}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-gold bg-forest-gold text-forest-dark font-bold transition hover:bg-forest-gold-light disabled:opacity-30"
                      title="Next Chapter"
                    >
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Vertical Route Navigator (Scroll-World Waypoints) */}
          <div className="absolute right-4 top-1/2 z-40 -translate-y-1/2 flex flex-col items-center gap-6 md:right-8">
            <div className="relative flex flex-col items-center gap-5">
              {/* Vertical connecting line */}
              <div className="absolute top-2 bottom-2 w-0.5 bg-white/20" />

              {scenes.map((scene, i) => {
                const isActive = activeIdx === i;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => jumpToScene(i)}
                    className="group relative z-10 flex items-center justify-center p-1"
                    aria-label={`Jump to ${scene.label}`}
                  >
                    {/* Hover label tooltip */}
                    <span className="pointer-events-none absolute right-8 rounded-full border border-white/20 bg-forest-dark/95 px-3 py-1 text-xs font-semibold text-white whitespace-nowrap opacity-0 shadow-lift transition-all duration-200 group-hover:opacity-100 group-hover:-translate-x-1">
                      {scene.chapter} · {scene.label}
                    </span>

                    {/* Dot */}
                    <span
                      className={`block rounded-full transition-all duration-300 ${
                        isActive
                          ? "h-4 w-4 bg-forest-gold ring-4 ring-forest-gold/30 shadow-[0_0_12px_#c29d59]"
                          : "h-2.5 w-2.5 bg-white/50 group-hover:bg-white group-hover:scale-125"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Interactive Scroll Hint */}
          <div className="pointer-events-none absolute inset-x-0 bottom-6 z-35 flex flex-col items-center justify-center gap-2 text-white/60">
            <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.25em]">
              Scroll to fly through the sanctuary
            </span>
            <div className="flex h-8 w-5 items-start justify-center rounded-full border border-white/30 p-1">
              <span className="h-2 w-1 animate-bounce rounded-full bg-forest-gold" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
