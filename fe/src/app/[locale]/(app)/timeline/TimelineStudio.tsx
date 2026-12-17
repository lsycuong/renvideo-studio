"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  LayoutGrid,
  Columns,
  Sliders,
  Info,
  Settings,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Scissors,
  MousePointer,
  Download,
  Upload,
  Trash2,
  Sparkles,
  Film,
  Image as ImageIcon,
  Music,
  Loader2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { authFetch } from "@/services/authFetch";
import { fetchModelsConfig, ModelConfig } from "@/constants/models";
import { API_ASSET } from "@/constants";
import { useAuthStore } from "@/stores/authStore";
import {
  MediaItem,
  MediaKind,
  TimelineClip,
  StoryboardPanel,
  StudioTab,
  StudioConfig,
} from "./types";
import { exportTimelineVideo } from "./exportTimeline";

const DEFAULT_EFFECTS = {
  brightness: 100,
  contrast: 100,
  saturate: 100,
  opacity: 100,
};

function formatTimecode(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const frames = Math.floor((seconds % 1) * 30);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
}

export default function TimelineStudio() {
  const user = useAuthStore((s) => s.user);
  const openAuthModal = useAuthStore((s) => s.openAuthModal);

  const [activeTab, setActiveTab] = useState<StudioTab>("library");
  const [libraryFilter, setLibraryFilter] = useState<"all" | MediaKind>("all");
  const [mediaList, setMediaList] = useState<MediaItem[]>([]);
  const [clips, setClips] = useState<TimelineClip[]>([]);
  const [selectedClipId, setSelectedClipId] = useState<string | null>(null);

  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [pxPerSec, setPxPerSec] = useState(40);
  const [toolMode, setToolMode] = useState<"select" | "split">("select");

  const [config, setConfig] = useState<StudioConfig>({
    aspectRatio: "16:9",
    resolution: "720p",
    fps: 30,
  });

  // Create AI panel state
  const [createMode, setCreateMode] = useState<"video" | "image">("video");
  const [aiModels, setAiModels] = useState<ModelConfig[]>([]);
  const [selectedModel, setSelectedModel] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [genError, setGenError] = useState("");

  // Storyboard panels state
  const [panels, setPanels] = useState<StoryboardPanel[]>([
    { id: "p-1", title: "Scene 1", prompt: "", status: "idle" },
    { id: "p-2", title: "Scene 2", prompt: "", status: "idle" },
  ]);

  // Render/Export state
  const [isRendering, setIsRendering] = useState(false);
  const [renderProgress, setRenderProgress] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const playTimerRef = useRef<number | null>(null);

  const totalDuration = useMemo(() => {
    const maxEnd = clips.reduce((acc, c) => Math.max(acc, c.startTime + c.duration), 0);
    return Math.max(10, Math.ceil(maxEnd));
  }, [clips]);

  const selectedClip = useMemo(
    () => clips.find((c) => c.id === selectedClipId) || null,
    [clips, selectedClipId],
  );

  // Load user's creations into Project Media
  useEffect(() => {
    if (!user) return;
    authFetch("/generate/tasks/history?limit=30")
      .then((res) => res.json())
      .then((tasks) => {
        if (!Array.isArray(tasks)) return;
        const items: MediaItem[] = tasks
          .filter((t: any) => t.status === "success" && (t.video_url || t.image_url))
          .map((t: any) => {
            const rawUrl = t.video_url || t.image_url;
            const fullUrl = rawUrl.startsWith("http") ? rawUrl : `${API_ASSET}${rawUrl}`;
            const isVideo = t.type === "video" || Boolean(t.video_url);
            return {
              id: `task-${t.id || t.task_id}`,
              name: t.prompt ? t.prompt.slice(0, 28) : `${t.model || "AI"} ${t.type}`,
              type: isVideo ? "video" : "image",
              url: fullUrl,
              duration: Number(t.duration) || 5,
              thumbnail: t.cover_url
                ? t.cover_url.startsWith("http")
                  ? t.cover_url
                  : `${API_ASSET}${t.cover_url}`
                : undefined,
            };
          });
        setMediaList((prev) => {
          const existingIds = new Set(prev.map((m) => m.id));
          return [...prev, ...items.filter((i) => !existingIds.has(i.id))];
        });
      })
      .catch(() => {});
  }, [user]);

  // Load AI models for Create tab
  useEffect(() => {
    const type = createMode === "video" ? "text2video" : "reference2image";
    fetchModelsConfig(type).then((list) => {
      setAiModels(list);
      if (list.length > 0 && !list.some((m) => m.id === selectedModel)) {
        setSelectedModel(list[0].id);
      }
    });
  }, [createMode, selectedModel]);

  // Playback loop
  useEffect(() => {
    if (!isPlaying) {
      if (playTimerRef.current) cancelAnimationFrame(playTimerRef.current);
      return;
    }
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setCurrentTime((prev) => {
        const next = prev + dt;
        if (next >= totalDuration) {
          setIsPlaying(false);
          return 0;
        }
        return next;
      });
      playTimerRef.current = requestAnimationFrame(tick);
    };
    playTimerRef.current = requestAnimationFrame(tick);
    return () => {
      if (playTimerRef.current) cancelAnimationFrame(playTimerRef.current);
    };
  }, [isPlaying, totalDuration]);

  // Active visual clip at currentTime
  const activeVisualClip = useMemo(() => {
    const active = clips
      .filter(
        (c) =>
          (c.type === "video" || c.type === "image") &&
          currentTime >= c.startTime &&
          currentTime < c.startTime + c.duration,
      )
      .sort((a, b) => b.trackIndex - a.trackIndex);
    return active[0] || null;
  }, [clips, currentTime]);

  // Sync preview video element
  useEffect(() => {
    const vid = previewVideoRef.current;
    if (!vid || !activeVisualClip || activeVisualClip.type !== "video") return;
    const offset = activeVisualClip.trimStart + (currentTime - activeVisualClip.startTime);
    if (Math.abs(vid.currentTime - offset) > 0.35) {
      vid.currentTime = offset;
    }
    if (isPlaying && vid.paused) {
      vid.play().catch(() => {});
    } else if (!isPlaying && !vid.paused) {
      vid.pause();
    }
  }, [activeVisualClip, currentTime, isPlaying]);

  const handleImportFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    Array.from(files).forEach((file) => {
      const url = URL.createObjectURL(file);
      const kind: MediaKind = file.type.startsWith("audio")
        ? "audio"
        : file.type.startsWith("image")
          ? "image"
          : "video";

      const newItem: MediaItem = {
        id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        type: kind,
        url,
        duration: 5,
      };

      if (kind === "video" || kind === "audio") {
        const el = document.createElement(kind);
        el.src = url;
        el.onloadedmetadata = () => {
          const dur = Math.max(1, Math.round(el.duration * 10) / 10);
          setMediaList((prev) =>
            prev.map((m) => (m.id === newItem.id ? { ...m, duration: dur } : m)),
          );
        };
      }
      setMediaList((prev) => [newItem, ...prev]);
    });
    e.target.value = "";
  };

  const addMediaToTimeline = useCallback(
    (item: MediaItem, trackOverride?: number) => {
      const targetTrack = trackOverride ?? (item.type === "audio" ? 2 : 0);
      setClips((prev) => {
        const trackClips = prev.filter((c) => c.trackIndex === targetTrack);
        const startTime = trackClips.reduce(
          (max, c) => Math.max(max, c.startTime + c.duration),
          0,
        );
        const newClip: TimelineClip = {
          id: `clip-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          mediaId: item.id,
          name: item.name,
          type: item.type,
          url: item.url,
          trackIndex: targetTrack,
          startTime,
          duration: item.duration || 5,
          trimStart: 0,
          effects: { ...DEFAULT_EFFECTS },
        };
        setSelectedClipId(newClip.id);
        return [...prev, newClip];
      });
    },
    [],
  );

  const handleSplitSelected = () => {
    if (!selectedClip) return;
    if (
      currentTime <= selectedClip.startTime + 0.1 ||
      currentTime >= selectedClip.startTime + selectedClip.duration - 0.1
    ) {
      return;
    }
    const splitOffset = currentTime - selectedClip.startTime;
    const firstPart: TimelineClip = {
      ...selectedClip,
      duration: Number(splitOffset.toFixed(2)),
    };
    const secondPart: TimelineClip = {
      ...selectedClip,
      id: `clip-${Date.now()}-split`,
      startTime: Number(currentTime.toFixed(2)),
      duration: Number((selectedClip.duration - splitOffset).toFixed(2)),
      trimStart: Number((selectedClip.trimStart + splitOffset).toFixed(2)),
    };
    setClips((prev) =>
      prev.flatMap((c) => (c.id === selectedClip.id ? [firstPart, secondPart] : [c])),
    );
    setSelectedClipId(secondPart.id);
  };

  const handleDeleteSelected = () => {
    if (!selectedClipId) return;
    setClips((prev) => prev.filter((c) => c.id !== selectedClipId));
    setSelectedClipId(null);
  };

  const updateSelectedClip = (patch: Partial<TimelineClip>) => {
    if (!selectedClipId) return;
    setClips((prev) =>
      prev.map((c) => (c.id === selectedClipId ? { ...c, ...patch } : c)),
    );
  };

  const handleGenerateInStudio = async (promptText?: string, forceMode?: "video" | "image") => {
    if (!user) {
      openAuthModal();
      return;
    }
    const mode = forceMode || createMode;
    const promptToUse = (promptText ?? aiPrompt).trim();
    if (!promptToUse) {
      setGenError("Please enter a prompt.");
      return;
    }

    setGenError("");
    setIsGenerating(true);

    try {
      const endpoint =
        mode === "image" ? "/generate/image/text2img" : "/generate/video/text2video";
      const payload =
        mode === "image"
          ? {
              model: selectedModel || "flux",
              prompt: promptToUse,
              resolution: "1080p",
              aspect_ratio: config.aspectRatio,
              images: [],
            }
          : {
              model: selectedModel || "veo-3.1",
              prompt: promptToUse,
              resolution: config.resolution,
              duration: 5,
              aspect_ratio: config.aspectRatio,
              seed: Math.floor(Math.random() * 1000000),
            };

      const res = await authFetch(endpoint, { method: "POST", body: payload });
      const data = await res.json();

      if (!res.ok || !data?.response?.task_id) {
        throw new Error(data?.message || data?.msg || "Generation failed");
      }

      const taskId = data.response.task_id;
      let finalUrl: string | null =
        data.response.status === "success" ? data.response.url : null;

      // Poll until done if async
      if (!finalUrl) {
        for (let i = 0; i < 60; i++) {
          await new Promise((r) => setTimeout(r, 4000));
          const stRes = await authFetch(`/generate/tasks/status/${taskId}`);
          const stData = await stRes.json();
          if (stData?.status === "success" && stData?.result_url) {
            finalUrl = stData.result_url;
            break;
          }
          if (["failed", "error", "cancelled"].includes(stData?.status)) {
            throw new Error("AI task failed on provider.");
          }
        }
      }

      if (!finalUrl) {
        throw new Error("Timed out waiting for AI generation.");
      }

      const fullUrl = finalUrl.startsWith("http") ? finalUrl : `${API_ASSET}${finalUrl}`;
      const mediaItem: MediaItem = {
        id: `gen-${Date.now()}`,
        name: promptToUse.slice(0, 28),
        type: mode,
        url: fullUrl,
        duration: 5,
      };
      setMediaList((prev) => [mediaItem, ...prev]);
      addMediaToTimeline(mediaItem, 0);
      setActiveTab("library");
      setAiPrompt("");
    } catch (err: any) {
      setGenError(err.message || "Error generating media");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRenderExport = async () => {
    if (clips.length === 0) return;
    setIsRendering(true);
    setRenderProgress(0);
    setIsPlaying(false);
    try {
      const blob = await exportTimelineVideo(
        clips,
        totalDuration,
        config,
        setRenderProgress,
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `seq-studio-${Date.now()}.webm`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err: any) {
      alert(err.message || "Export failed");
    } finally {
      setIsRendering(false);
    }
  };

  const filteredMedia = mediaList.filter(
    (m) => libraryFilter === "all" || m.type === libraryFilter,
  );

  return (
    <div className="flex flex-col h-screen w-full bg-[#09090b] text-zinc-200 select-none overflow-hidden">
      {/* Top Studio Header */}
      <header className="h-12 px-4 border-b border-white/10 bg-[#0d0d10] flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <Link
            href="/home"
            className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition"
            title="Back to Home"
          >
            <ArrowLeft size={18} />
          </Link>
          <div className="flex items-center gap-2">
            <span className="font-bold text-white tracking-tight">SEQ Studio</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-zinc-300 border border-white/10">
              Beta v0.2
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-400 hidden sm:inline">
            {config.resolution} · {config.aspectRatio} · {config.fps}fps
          </span>
          <button
            onClick={handleRenderExport}
            disabled={isRendering || clips.length === 0}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white text-black text-xs font-semibold hover:bg-zinc-200 disabled:opacity-40 cursor-pointer transition"
          >
            {isRendering ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Rendering {renderProgress}%
              </>
            ) : (
              <>
                <Download size={14} />
                Export
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Far-Left Tool Rail */}
        <nav className="w-16 border-r border-white/10 bg-[#0d0d10] flex flex-col items-center py-3 gap-2 flex-shrink-0">
          {(
            [
              { id: "create", icon: Plus, label: "Create" },
              { id: "library", icon: LayoutGrid, label: "Library" },
              { id: "panels", icon: Columns, label: "Panels" },
              { id: "effects", icon: Sliders, label: "Effects" },
              { id: "details", icon: Info, label: "Details" },
              { id: "config", icon: Settings, label: "Config" },
            ] as const
          ).map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`w-12 py-2 rounded-xl flex flex-col items-center gap-1 text-[10px] font-medium transition cursor-pointer ${
                activeTab === id
                  ? "bg-white/15 text-white"
                  : "text-zinc-500 hover:text-zinc-200 hover:bg-white/5"
              }`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        {/* Left Side Panel */}
        <aside className="w-72 border-r border-white/10 bg-[#0f0f13] flex flex-col min-h-0 flex-shrink-0">
          {activeTab === "library" && (
            <>
              <div className="p-3 border-b border-white/10 flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Project Media</span>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/15 text-xs text-white cursor-pointer"
                >
                  <Upload size={12} /> Import
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*,image/*,audio/*"
                  multiple
                  className="hidden"
                  onChange={handleImportFiles}
                />
              </div>
              <div className="px-3 py-2 flex gap-1.5 border-b border-white/5">
                {(["all", "video", "image", "audio"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setLibraryFilter(f)}
                    className={`px-2.5 py-1 rounded-full text-[11px] capitalize cursor-pointer transition ${
                      libraryFilter === f
                        ? "bg-white text-black font-semibold"
                        : "text-zinc-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {filteredMedia.length === 0 ? (
                  <p className="text-xs text-zinc-500 text-center py-8">
                    No media yet. Generate with AI or click Import.
                  </p>
                ) : (
                  filteredMedia.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => addMediaToTimeline(item)}
                      className="group flex items-center gap-2.5 p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 cursor-pointer transition"
                      title="Click to add to timeline"
                    >
                      <div className="w-12 h-9 rounded bg-black/60 flex items-center justify-center overflow-hidden flex-shrink-0">
                        {item.type === "image" ? (
                          <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                        ) : item.type === "video" ? (
                          <Film size={16} className="text-indigo-400" />
                        ) : (
                          <Music size={16} className="text-emerald-400" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-zinc-200 truncate">{item.name}</p>
                        <p className="text-[10px] text-zinc-500 uppercase">
                          {item.duration}s · {item.type}
                        </p>
                      </div>
                      <Plus size={14} className="text-zinc-500 group-hover:text-white" />
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {activeTab === "create" && (
            <div className="p-3 flex flex-col gap-3 overflow-y-auto flex-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                  <Sparkles size={14} className="text-indigo-400" /> AI Create
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1 p-1 bg-white/5 rounded-lg">
                {(["video", "image"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setCreateMode(m)}
                    className={`py-1.5 text-xs rounded-md capitalize cursor-pointer ${
                      createMode === m ? "bg-white text-black font-semibold" : "text-zinc-400"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <div>
                <label className="text-[11px] text-zinc-400 block mb-1">Model</label>
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="w-full bg-[#18181d] border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white"
                >
                  {aiModels.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.credits ?? 0} cr)
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[11px] text-zinc-400 block mb-1">Prompt</label>
                <textarea
                  rows={4}
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Describe the scene you want to generate..."
                  className="w-full bg-[#18181d] border border-white/10 rounded-lg p-2.5 text-xs text-white resize-none focus:outline-none focus:border-indigo-500"
                />
              </div>
              {genError && <p className="text-[11px] text-red-400">{genError}</p>}
              <button
                onClick={() => handleGenerateInStudio()}
                disabled={isGenerating}
                className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
              >
                {isGenerating ? (
                  <>
                    <Loader2 size={14} className="animate-spin" /> Generating...
                  </>
                ) : (
                  <>
                    <Sparkles size={14} /> Generate & Add to Timeline
                  </>
                )}
              </button>
            </div>
          )}

          {activeTab === "panels" && (
            <div className="p-3 flex flex-col gap-3 overflow-y-auto flex-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Storyboard Panels</span>
                <button
                  onClick={() =>
                    setPanels((p) => [
                      ...p,
                      { id: `p-${Date.now()}`, title: `Scene ${p.length + 1}`, prompt: "", status: "idle" },
                    ])
                  }
                  className="text-[11px] px-2 py-1 rounded bg-white/10 hover:bg-white/15 text-white cursor-pointer"
                >
                  + Scene
                </button>
              </div>
              {panels.map((panel, idx) => (
                <div key={panel.id} className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs font-medium text-zinc-300">
                    <span>{panel.title}</span>
                    <span className="text-[10px] text-zinc-500">#{idx + 1}</span>
                  </div>
                  <textarea
                    rows={2}
                    value={panel.prompt}
                    onChange={(e) =>
                      setPanels((prev) =>
                        prev.map((p) => (p.id === panel.id ? { ...p, prompt: e.target.value } : p)),
                      )
                    }
                    placeholder="Scene prompt..."
                    className="w-full bg-[#18181d] border border-white/10 rounded p-2 text-xs text-white resize-none"
                  />
                  <button
                    disabled={isGenerating || !panel.prompt.trim()}
                    onClick={() => handleGenerateInStudio(panel.prompt, "video")}
                    className="w-full py-1.5 rounded bg-white/10 hover:bg-white/20 text-[11px] text-white disabled:opacity-40 cursor-pointer"
                  >
                    Generate Clip
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === "effects" && (
            <div className="p-3 space-y-4 overflow-y-auto flex-1">
              <span className="text-xs font-semibold text-white block">Clip Effects</span>
              {!selectedClip ? (
                <p className="text-xs text-zinc-500">Select a clip on the timeline to adjust effects.</p>
              ) : (
                (
                  [
                    { key: "brightness", label: "Brightness", min: 20, max: 200 },
                    { key: "contrast", label: "Contrast", min: 20, max: 200 },
                    { key: "saturate", label: "Saturation", min: 0, max: 200 },
                    { key: "opacity", label: "Opacity", min: 10, max: 100 },
                  ] as const
                ).map(({ key, label, min, max }) => (
                  <div key={key} className="space-y-1">
                    <div className="flex justify-between text-[11px] text-zinc-400">
                      <span>{label}</span>
                      <span>{selectedClip.effects[key]}%</span>
                    </div>
                    <input
                      type="range"
                      min={min}
                      max={max}
                      value={selectedClip.effects[key]}
                      onChange={(e) =>
                        updateSelectedClip({
                          effects: { ...selectedClip.effects, [key]: Number(e.target.value) },
                        })
                      }
                      className="w-full accent-indigo-500"
                    />
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === "details" && (
            <div className="p-3 space-y-3 overflow-y-auto flex-1">
              <span className="text-xs font-semibold text-white block">Clip Details</span>
              {!selectedClip ? (
                <p className="text-xs text-zinc-500">Select a clip on the timeline to inspect.</p>
              ) : (
                <div className="space-y-2.5 text-xs">
                  <div>
                    <label className="text-zinc-400 text-[11px]">Name</label>
                    <input
                      value={selectedClip.name}
                      onChange={(e) => updateSelectedClip({ name: e.target.value })}
                      className="w-full mt-1 bg-[#18181d] border border-white/10 rounded px-2 py-1.5 text-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-zinc-400 text-[11px]">Start (s)</label>
                      <input
                        type="number"
                        step="0.5"
                        min="0"
                        value={selectedClip.startTime}
                        onChange={(e) =>
                          updateSelectedClip({ startTime: Math.max(0, Number(e.target.value)) })
                        }
                        className="w-full mt-1 bg-[#18181d] border border-white/10 rounded px-2 py-1.5 text-white"
                      />
                    </div>
                    <div>
                      <label className="text-zinc-400 text-[11px]">Duration (s)</label>
                      <input
                        type="number"
                        step="0.5"
                        min="0.5"
                        value={selectedClip.duration}
                        onChange={(e) =>
                          updateSelectedClip({ duration: Math.max(0.5, Number(e.target.value)) })
                        }
                        className="w-full mt-1 bg-[#18181d] border border-white/10 rounded px-2 py-1.5 text-white"
                      />
                    </div>
                  </div>
                  <button
                    onClick={handleDeleteSelected}
                    className="w-full mt-2 py-1.5 rounded bg-red-500/20 hover:bg-red-500/30 text-red-300 flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Trash2 size={13} /> Delete Clip
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === "config" && (
            <div className="p-3 space-y-3 overflow-y-auto flex-1 text-xs">
              <span className="text-xs font-semibold text-white block">Project Config</span>
              <div>
                <label className="text-zinc-400 text-[11px] block mb-1">Aspect Ratio</label>
                <select
                  value={config.aspectRatio}
                  onChange={(e) =>
                    setConfig((c) => ({ ...c, aspectRatio: e.target.value as StudioConfig["aspectRatio"] }))
                  }
                  className="w-full bg-[#18181d] border border-white/10 rounded px-2.5 py-1.5 text-white"
                >
                  <option value="16:9">16:9 (Landscape)</option>
                  <option value="9:16">9:16 (Vertical)</option>
                  <option value="1:1">1:1 (Square)</option>
                </select>
              </div>
              <div>
                <label className="text-zinc-400 text-[11px] block mb-1">Resolution</label>
                <select
                  value={config.resolution}
                  onChange={(e) =>
                    setConfig((c) => ({ ...c, resolution: e.target.value as StudioConfig["resolution"] }))
                  }
                  className="w-full bg-[#18181d] border border-white/10 rounded px-2.5 py-1.5 text-white"
                >
                  <option value="720p">720p HD</option>
                  <option value="1080p">1080p Full HD</option>
                </select>
              </div>
              <div>
                <label className="text-zinc-400 text-[11px] block mb-1">Frame Rate</label>
                <select
                  value={config.fps}
                  onChange={(e) =>
                    setConfig((c) => ({ ...c, fps: Number(e.target.value) as StudioConfig["fps"] }))
                  }
                  className="w-full bg-[#18181d] border border-white/10 rounded px-2.5 py-1.5 text-white"
                >
                  <option value={24}>24 fps</option>
                  <option value={30}>30 fps</option>
                  <option value={60}>60 fps</option>
                </select>
              </div>
            </div>
          )}
        </aside>

        {/* Right Area: Preview + Timeline */}
        <div className="flex-1 flex flex-col min-w-0 min-h-0">
          {/* Preview Monitor */}
          <div className="flex-1 bg-black flex items-center justify-center p-4 min-h-0 relative">
            {activeVisualClip ? (
              <div
                className="relative max-h-full max-w-full flex items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-black"
                style={{
                  aspectRatio: config.aspectRatio.replace(":", "/"),
                  height: "100%",
                  opacity: activeVisualClip.effects.opacity / 100,
                  filter: `brightness(${activeVisualClip.effects.brightness}%) contrast(${activeVisualClip.effects.contrast}%) saturate(${activeVisualClip.effects.saturate}%)`,
                }}
              >
                {activeVisualClip.type === "video" ? (
                  <video
                    ref={previewVideoRef}
                    src={activeVisualClip.url}
                    className="w-full h-full object-contain"
                    playsInline
                    muted
                  />
                ) : (
                  <img
                    src={activeVisualClip.url}
                    alt={activeVisualClip.name}
                    className="w-full h-full object-contain"
                  />
                )}
              </div>
            ) : (
              <div className="text-center text-zinc-500 space-y-2">
                <Film size={32} className="mx-auto opacity-40" />
                <p className="text-sm font-medium text-zinc-400">No clips in timeline</p>
                <p className="text-xs text-zinc-600">
                  Add media from Library or generate AI content to preview
                </p>
              </div>
            )}
          </div>

          {/* Transport & Tool Bar */}
          <div className="h-11 px-4 border-y border-white/10 bg-[#0d0d10] flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentTime(0)}
                className="p-1.5 rounded hover:bg-white/10 text-zinc-400 hover:text-white cursor-pointer"
                title="Jump to start"
              >
                <SkipBack size={15} />
              </button>
              <button
                onClick={() => setIsPlaying((p) => !p)}
                className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                title={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              </button>
              <button
                onClick={() => setCurrentTime(totalDuration)}
                className="p-1.5 rounded hover:bg-white/10 text-zinc-400 hover:text-white cursor-pointer"
                title="Jump to end"
              >
                <SkipForward size={15} />
              </button>
              <span className="ml-2 font-mono text-xs text-zinc-300">
                {formatTimecode(currentTime)} <span className="text-zinc-600">/</span>{" "}
                <span className="text-zinc-500">{formatTimecode(totalDuration)}</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setToolMode("select")}
                className={`flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer ${
                  toolMode === "select" ? "bg-white/15 text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                <MousePointer size={12} /> SELECT
              </button>
              <button
                onClick={handleSplitSelected}
                disabled={!selectedClip}
                className="flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium text-zinc-300 hover:bg-white/10 disabled:opacity-40 cursor-pointer"
              >
                <Scissors size={12} /> SPLIT
              </button>
              <button
                onClick={handleRenderExport}
                disabled={isRendering || clips.length === 0}
                className="flex items-center gap-1 px-3 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold disabled:opacity-40 cursor-pointer"
              >
                <Play size={12} /> RENDER
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setPxPerSec((z) => Math.max(20, z - 10))}
                className="p-1 rounded hover:bg-white/10 text-zinc-400 cursor-pointer"
              >
                <ZoomOut size={14} />
              </button>
              <span className="text-[11px] text-zinc-400 w-12 text-center">{pxPerSec}px/s</span>
              <button
                onClick={() => setPxPerSec((z) => Math.min(100, z + 10))}
                className="p-1 rounded hover:bg-white/10 text-zinc-400 cursor-pointer"
              >
                <ZoomIn size={14} />
              </button>
            </div>
          </div>

          {/* Multi-Track Timeline */}
          <div className="h-56 bg-[#0a0a0d] overflow-x-auto overflow-y-auto relative flex-shrink-0">
            <div
              className="relative min-w-full"
              style={{ width: `${Math.max(900, totalDuration * pxPerSec + 120)}px` }}
            >
              {/* Ruler */}
              <div
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = Math.max(0, e.clientX - rect.left - 80);
                  setCurrentTime(Math.min(totalDuration, Number((x / pxPerSec).toFixed(2))));
                }}
                className="h-7 border-b border-white/10 bg-[#0f0f13] flex items-center pl-20 relative cursor-pointer"
              >
                {Array.from({ length: totalDuration + 1 }).map((_, sec) => (
                  <div
                    key={sec}
                    className="absolute top-0 bottom-0 border-l border-white/10 pl-1 text-[10px] text-zinc-500 font-mono flex items-center"
                    style={{ left: `${80 + sec * pxPerSec}px` }}
                  >
                    {sec}s
                  </div>
                ))}
              </div>

              {/* Playhead */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-indigo-500 z-20 pointer-events-none"
                style={{ left: `${80 + currentTime * pxPerSec}px` }}
              >
                <div className="w-2.5 h-2.5 -ml-1 bg-indigo-500 rotate-45" />
              </div>

              {/* Tracks */}
              {[
                { idx: 0, label: "Video 1", icon: Film },
                { idx: 1, label: "Overlay", icon: ImageIcon },
                { idx: 2, label: "Audio", icon: Music },
              ].map((track) => {
                const TrackIcon = track.icon;
                const trackClips = clips.filter((c) => c.trackIndex === track.idx);
                return (
                  <div
                    key={track.idx}
                    className="h-14 border-b border-white/5 flex items-center relative"
                  >
                    <div className="w-20 h-full border-r border-white/10 bg-[#0d0d10] flex items-center justify-center gap-1 text-[11px] text-zinc-400 flex-shrink-0 z-10">
                      <TrackIcon size={12} />
                      <span>{track.label}</span>
                    </div>
                    <div className="flex-1 h-full relative">
                      {trackClips.map((clip) => (
                        <div
                          key={clip.id}
                          onClick={() => setSelectedClipId(clip.id)}
                          style={{
                            left: `${clip.startTime * pxPerSec}px`,
                            width: `${Math.max(24, clip.duration * pxPerSec)}px`,
                          }}
                          className={`absolute top-1.5 bottom-1.5 rounded-md px-2 flex items-center justify-between text-[11px] truncate cursor-pointer border transition ${
                            selectedClipId === clip.id
                              ? "bg-indigo-600/40 border-indigo-400 text-white"
                              : clip.type === "audio"
                                ? "bg-emerald-600/25 border-emerald-500/40 text-emerald-200"
                                : "bg-zinc-800/90 border-white/15 text-zinc-200 hover:border-white/30"
                          }`}
                        >
                          <span className="truncate">{clip.name}</span>
                          <span className="text-[10px] opacity-60 ml-1">{clip.duration}s</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
