import { StudioConfig, TimelineClip } from "./types";

function getCanvasSize(config: StudioConfig): { width: number; height: number } {
  const is1080 = config.resolution === "1080p";
  if (config.aspectRatio === "9:16") {
    return is1080 ? { width: 1080, height: 1920 } : { width: 720, height: 1280 };
  }
  if (config.aspectRatio === "1:1") {
    return is1080 ? { width: 1080, height: 1080 } : { width: 720, height: 720 };
  }
  return is1080 ? { width: 1920, height: 1080 } : { width: 1280, height: 720 };
}

export async function exportTimelineVideo(
  clips: TimelineClip[],
  totalDuration: number,
  config: StudioConfig,
  onProgress: (pct: number) => void,
): Promise<Blob> {
  const visualClips = clips.filter((c) => c.type === "video" || c.type === "image");
  if (visualClips.length === 0) {
    throw new Error("No video or image clips in timeline to render.");
  }

  const { width, height } = getCanvasSize(config);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable.");

  // Preload media elements
  const mediaElements = new Map<string, HTMLVideoElement | HTMLImageElement>();
  await Promise.all(
    visualClips.map(
      (clip) =>
        new Promise<void>((resolve) => {
          if (mediaElements.has(clip.url)) {
            resolve();
            return;
          }
          if (clip.type === "image") {
            const img = new Image();
            img.crossOrigin = "anonymous";
            img.onload = () => {
              mediaElements.set(clip.url, img);
              resolve();
            };
            img.onerror = () => resolve();
            img.src = clip.url;
          } else {
            const video = document.createElement("video");
            video.crossOrigin = "anonymous";
            video.muted = true;
            video.playsInline = true;
            video.preload = "auto";
            video.onloadeddata = () => {
              mediaElements.set(clip.url, video);
              resolve();
            };
            video.onerror = () => resolve();
            video.src = clip.url;
          }
        }),
    ),
  );

  const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
    ? "video/webm;codecs=vp9"
    : "video/webm";

  const stream = canvas.captureStream(config.fps);
  const recorder = new MediaRecorder(stream, {
    mimeType,
    videoBitsPerSecond: config.resolution === "1080p" ? 6_000_000 : 3_000_000,
  });

  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  const renderDone = new Promise<Blob>((resolve) => {
    recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }));
  });

  recorder.start(200);

  const durationMs = Math.max(1000, totalDuration * 1000);
  const frameIntervalMs = 1000 / config.fps;
  const startWall = performance.now();

  await new Promise<void>((resolve) => {
    const step = async () => {
      const elapsedMs = performance.now() - startWall;
      const t = elapsedMs / 1000;
      onProgress(Math.min(99, Math.round((elapsedMs / durationMs) * 100)));

      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);

      const activeClips = visualClips
        .filter((c) => t >= c.startTime && t < c.startTime + c.duration)
        .sort((a, b) => b.trackIndex - a.trackIndex);

      for (const clip of activeClips) {
        const el = mediaElements.get(clip.url);
        if (!el) continue;

        ctx.save();
        ctx.globalAlpha = clip.effects.opacity / 100;
        ctx.filter = `brightness(${clip.effects.brightness}%) contrast(${clip.effects.contrast}%) saturate(${clip.effects.saturate}%)`;

        if (el instanceof HTMLVideoElement) {
          const targetTime = clip.trimStart + (t - clip.startTime);
          if (Math.abs(el.currentTime - targetTime) > 0.25) {
            el.currentTime = targetTime;
          }
          if (el.paused) {
            el.play().catch(() => {});
          }
        }
        ctx.drawImage(el, 0, 0, width, height);
        ctx.restore();
      }

      if (elapsedMs >= durationMs) {
        mediaElements.forEach((el) => {
          if (el instanceof HTMLVideoElement) el.pause();
        });
        resolve();
      } else {
        setTimeout(step, frameIntervalMs);
      }
    };
    step();
  });

  recorder.stop();
  onProgress(100);
  return renderDone;
}
