import { useEffect, useRef, useState, type RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clock } from "./time";
import { LESSON_VIDEO } from "../../../lib/media";
import { LuMaximize, LuMinimize, LuPause, LuPlay, LuRotateCcw, LuRotateCw, LuVolume2, LuVolumeX } from "react-icons/lu";

const SPEEDS = [1, 1.25, 1.5, 2, 0.75];

interface PlayerProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  poster: string;
  markers: { at: number; label: string }[]; // chapter starts, 0 to 1 along the bar
  nextTitle?: string;
  onNext: () => void;
  shortcuts?: boolean;
}

// Custom video player: chapter markers, hover time, speed, shortcuts, and an "Up next" countdown.
const Player = ({ videoRef, poster, markers, nextTitle, onNext, shortcuts = true }: PlayerProps) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const idle = useRef<number>(undefined);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [full, setFull] = useState(false);
  const [showUi, setShowUi] = useState(true);
  const [hover, setHover] = useState<number | null>(null);
  const [ended, setEnded] = useState(false);

  const v = () => videoRef.current;
  const toggle = () => {
    const video = v();
    if (!video) return;
    if (video.paused) video.play();
    else video.pause();
  };
  const skip = (s: number) => {
    const video = v();
    if (video) video.currentTime = Math.max(0, Math.min(video.duration || 0, video.currentTime + s));
  };
  const toggleFull = () => (document.fullscreenElement ? document.exitFullscreen() : boxRef.current?.requestFullscreen());

  // Controls fade out after a moment of no mouse movement while playing.
  const wake = () => {
    setShowUi(true);
    window.clearTimeout(idle.current);
    idle.current = window.setTimeout(() => setShowUi(false), 2500);
  };

  useEffect(() => {
    const onFull = () => setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFull);
    return () => document.removeEventListener("fullscreenchange", onFull);
  }, []);

  // Keyboard shortcuts, ignored while typing in a field.
  useEffect(() => {
    if (!shortcuts) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea, [contenteditable]")) return;
      const key = e.key.toLowerCase();
      const video = videoRef.current;
      if (!video) return;
      if (key === " " || key === "k") {
        e.preventDefault();
        if (video.paused) video.play();
        else video.pause();
      } else if (key === "j" || key === "arrowleft") video.currentTime = Math.max(0, video.currentTime - (key === "j" ? 10 : 5));
      else if (key === "l" || key === "arrowright") video.currentTime = Math.min(video.duration || 0, video.currentTime + (key === "l" ? 10 : 5));
      else if (key === "m") video.muted = !video.muted;
      else if (key === "f") toggleFull();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [videoRef, shortcuts]);

  const cycleSpeed = () => {
    const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
    setSpeed(next);
    if (v()) v()!.playbackRate = next;
  };

  const seekAt = (clientX: number, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return Math.max(0, Math.min(1, (clientX - r.left) / r.width));
  };

  const progress = length ? time / length : 0;
  const uiVisible = showUi || !playing;

  return (
    <div
      ref={boxRef}
      onMouseMove={wake}
      onMouseLeave={() => playing && setShowUi(false)}
      className={`group relative overflow-hidden bg-black-primary ${full ? "" : "rounded-3xl"} ${uiVisible ? "" : "cursor-none"}`}
    >
      <video
        ref={videoRef}
        poster={poster}
        preload="metadata"
        playsInline
        onClick={toggle}
        onPlay={() => {
          setPlaying(true);
          setEnded(false);
          wake();
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        onEnded={() => setEnded(true)}
        className="aspect-video w-full bg-black-primary"
      >
        {LESSON_VIDEO.map((v) => (
          <source key={v.src} src={v.src} type={v.type} />
        ))}
      </video>

      {/* Big play button before starting */}
      <AnimatePresence>
        {!playing && !ended && (
          <motion.button
            type="button"
            aria-label="Play"
            onClick={toggle}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.3 }}
            className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-xl sm:h-20 sm:w-20 sm:text-2xl text-primary shadow-[0_20px_50px_-10px_rgba(107,102,222,0.8)] transition hover:scale-105"
          >
            <LuPlay className="translate-x-0.5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Up next: counts down, then moves on */}
      <AnimatePresence>
        {ended && nextTitle && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex items-center justify-center bg-black-primary/80 backdrop-blur-sm">
            <div className="flex flex-col items-center text-center text-white">
              <p className="text-xs text-white/60">Up next</p>
              <p className="mt-1 max-w-sm px-4 font-semibold sm:text-lg">{nextTitle}</p>
              <button type="button" onClick={onNext} className="relative mt-3 flex h-16 w-16 items-center justify-center sm:mt-5 sm:h-20 sm:w-20" aria-label="Play next lesson now">
                <svg viewBox="0 0 80 80" className="absolute inset-0 -rotate-90">
                  <circle cx="40" cy="40" r="36" className="fill-none stroke-white/15" strokeWidth="4" />
                  <motion.circle
                    cx="40"
                    cy="40"
                    r="36"
                    className="fill-none stroke-primary"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 5, ease: "linear" }}
                    onAnimationComplete={onNext}
                  />
                </svg>
                <LuPlay className="translate-x-0.5 text-2xl" />
              </button>
              <button type="button" onClick={() => setEnded(false)} className="mt-2 text-sm text-white/60 hover:text-white sm:mt-4">
                Cancel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Control bar */}
      <motion.div
        animate={{ opacity: uiVisible ? 1 : 0, y: uiVisible ? 0 : 10 }}
        transition={{ duration: 0.25 }}
        className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black-primary/90 via-black-primary/40 to-transparent px-4 pb-3 pt-12 text-white"
      >
        {/* Scrubber with chapter markers and a hover time bubble */}
        <div
          className="relative flex h-5 cursor-pointer items-center"
          onMouseMove={(e) => setHover(seekAt(e.clientX, e.currentTarget))}
          onMouseLeave={() => setHover(null)}
          onClick={(e) => {
            const video = v();
            if (video && length) video.currentTime = seekAt(e.clientX, e.currentTarget) * length;
          }}
        >
          <div className="relative h-1 w-full overflow-hidden rounded-full bg-white/20 transition-all group-hover:h-1.5">
            {hover !== null && <span className="absolute inset-y-0 left-0 bg-white/25" style={{ width: `${hover * 100}%` }} />}
            <span className="absolute inset-y-0 left-0 rounded-full bg-primary" style={{ width: `${progress * 100}%` }} />
          </div>
          {markers.map((m) => (
            <span key={m.label} title={m.label} className="absolute h-2.5 w-0.5 rounded-full bg-white/70" style={{ left: `${m.at * 100}%` }} />
          ))}
          <span className="absolute h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-white shadow" style={{ left: `${progress * 100}%` }} />
          {hover !== null && length > 0 && (
            <span className="absolute -top-8 -translate-x-1/2 rounded-md bg-white px-2 py-0.5 text-xs font-medium text-black-primary tabular-nums" style={{ left: `${hover * 100}%` }}>
              {clock(hover * length)}
            </span>
          )}
        </div>

        <div className="mt-1.5 flex items-center gap-1 text-lg">
          <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={toggle} className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-white/10">
            {playing ? <LuPause /> : <LuPlay />}
          </button>
          <button type="button" aria-label="Back 10 seconds" onClick={() => skip(-10)} className="hidden h-9 w-9 items-center justify-center rounded-lg hover:bg-white/10 sm:flex">
            <LuRotateCcw />
          </button>
          <button type="button" aria-label="Forward 10 seconds" onClick={() => skip(10)} className="hidden h-9 w-9 items-center justify-center rounded-lg hover:bg-white/10 sm:flex">
            <LuRotateCw />
          </button>
          <button type="button" aria-label={muted ? "Unmute" : "Mute"} onClick={() => v() && (v()!.muted = !muted)} className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-white/10">
            {muted ? <LuVolumeX /> : <LuVolume2 />}
          </button>
          <span className="ml-1 text-xs text-white/80 tabular-nums">
            {clock(time)} / {clock(length)}
          </span>
          <span className="flex-1" />
          <button type="button" aria-label="Playback speed" onClick={cycleSpeed} className="h-8 rounded-lg px-2 text-xs font-semibold tabular-nums hover:bg-white/10">
            {speed}x
          </button>
          <button type="button" aria-label={full ? "Exit full screen" : "Full screen"} onClick={toggleFull} className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-white/10">
            {full ? <LuMinimize /> : <LuMaximize />}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Player;
