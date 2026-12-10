import type { DragEvent } from "react";

export const MAX_VIDEO = 4 * 1024 ** 3;
export const MAX_RESOURCE = 50 * 1024 ** 2;

export const bytes = (n: number) => {
  if (n >= 1024 ** 3) return `${(n / 1024 ** 3).toFixed(1)} GB`;
  if (n >= 1024 ** 2) return `${(n / 1024 ** 2).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(n / 1024))} KB`;
};

export const clock = (seconds: number) => {
  const s = Math.round(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

export const titleFromFile = (name: string) => {
  const t = name
    .replace(/\.[^.]+$/, "")
    .replace(/^[\d\s._-]+/, "")
    .replace(/[_-]+/g, " ")
    .trim();
  return t ? t[0].toUpperCase() + t.slice(1) : "";
};

export const byName = (a: File, b: File) =>
  a.name.localeCompare(b.name, undefined, { numeric: true });

export const isVideo = (file: File) => file.type.startsWith("video/");

export const readVideo = (file: File) =>
  new Promise<{ duration: number; thumb: string }>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement("video");
    const done = (fn: () => void) => {
      URL.revokeObjectURL(url);
      fn();
    };
    video.muted = true;
    video.preload = "auto";
    video.onerror = () => done(() => reject(new Error("unreadable")));
    video.onloadedmetadata = () => {
      video.currentTime = Math.min(2, video.duration / 4);
    };
    video.onseeked = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 192;
      canvas.height = 108;
      canvas.getContext("2d")?.drawImage(video, 0, 0, 192, 108);
      const thumb = canvas.toDataURL("image/jpeg", 0.7);
      done(() => resolve({ duration: video.duration, thumb }));
    };
    video.src = url;
  });

export const hasFiles = (e: DragEvent) =>
  e.dataTransfer.types.includes("Files");
