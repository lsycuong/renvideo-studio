"use client";

import { useState, useEffect } from "react";
import { HistoryVideo } from "@/types";
import { API_BASE } from "@/constants";
import { authFetch } from "@/services/authFetch";

/**
 * useTaskLifecycle Hook
 * Manages the Server-Sent Events (SSE) connection to track video/image generation task progress.
 */
export const useTaskLifecycle = (
  isImageGeneration: boolean,
  resolution: string,
  onSuccess: (newItem: HistoryVideo) => void,
  onError: () => void,
  setIsProcessing: (state: boolean) => void,
  getProfile: () => void,
  initialTaskId: string | null = null,
) => {
  const [taskId, setTaskId] = useState<string | null>(initialTaskId);
  const [codeError, setCodeError] = useState("");

  useEffect(() => {
    if (initialTaskId) {
      setTaskId(initialTaskId);
      setIsProcessing(true);
    }
  }, [initialTaskId, setIsProcessing]);

  useEffect(() => {
    if (!taskId) return;
    const url = `${API_BASE}/generate/tasks/events/${taskId}`;
    const eventSource = new EventSource(url, { withCredentials: true });

    eventSource.onmessage = (event) => {
      try {
        const eventData = JSON.parse(event.data);
        const dataPayload = eventData.data || eventData;
        const currentStatus = dataPayload.state || dataPayload.status;
        const creation = dataPayload.creations?.[0];
        const resultUrl = creation?.url || dataPayload.video_url || dataPayload.url;

        if (currentStatus === "success" && resultUrl) {
          onSuccess({
            id: Date.now(),
            url: resultUrl,
            duration: isImageGeneration ? "Image" : "Video",
            size: resolution,
            type: isImageGeneration ? "image" : "video",
            createdAt: Date.now(),
          });
          getProfile();
          setTaskId(null);
          setIsProcessing(false);
          eventSource.close();
        } else if (["failed", "cancelled", "error"].includes(currentStatus)) {
          const msg = dataPayload.msg || "Server error occurred";
          setCodeError("Error: " + msg);
          setTaskId(null);
          setIsProcessing(false);
          eventSource.close();
          onError();
        }
      } catch (e) {
        console.error("SSE parsing error", e);
      }
    };

    eventSource.onerror = () => {
      eventSource.close();
    };

    const pollInterval = setInterval(async () => {
      try {
        const res = await authFetch(`/generate/tasks/status/${taskId}`);
        const statusData = await res.json();
        const currentStatus = statusData?.status;
        const resultUrl = statusData?.result_url;

        if (currentStatus === "success" && resultUrl) {
          onSuccess({
            id: Date.now(),
            url: resultUrl,
            duration: isImageGeneration ? "Image" : "Video",
            size: resolution,
            type: isImageGeneration ? "image" : "video",
            createdAt: Date.now(),
          });
          getProfile();
          setTaskId(null);
          setIsProcessing(false);
          eventSource.close();
          clearInterval(pollInterval);
        } else if (["failed", "cancelled", "error"].includes(currentStatus)) {
          setCodeError("Error: Task generation failed");
          setTaskId(null);
          setIsProcessing(false);
          eventSource.close();
          clearInterval(pollInterval);
          onError();
        }
      } catch {
        // Ignore transient polling errors
      }
    }, 4000);

    return () => {
      eventSource.close();
      clearInterval(pollInterval);
    };
  }, [taskId, isImageGeneration, resolution, onSuccess, onError, setIsProcessing, getProfile]);

  return {
    taskId,
    setTaskId,
    codeError,
    setCodeError,
  };
};
