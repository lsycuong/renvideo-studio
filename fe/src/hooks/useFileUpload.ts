"use client";

import { useState } from "react";
import { authFetch } from "@/services/authFetch";

/**
 * useFileUpload Hook
 * Manages image, video, and audio uploads with centralized authFetch.
 */
export const useFileUpload = (generationType: string) => {
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [imageUploadLoading, setImageUploadLoading] = useState(false);
  const [uploadedVideo, setUploadedVideo] = useState<string | null>(null);
  const [videoUploadLoading, setVideoUploadLoading] = useState(false);
  const [uploadedAudio, setUploadedAudio] = useState<string | null>(null);
  const [audioUploadLoading, setAudioUploadLoading] = useState(false);
  const [error, setError] = useState("");

  const handleImageUpload = async (file: File) => {
    if (!file) return;

    let maxImgs = 1;
    if (generationType === "reference2video") maxImgs = 3;
    else if (["one-click-mv", "mimic", "ad-one-click"].includes(generationType)) maxImgs = 7;

    const formData = new FormData();
    formData.append("file", file);

    try {
      setImageUploadLoading(true);
      const res = await authFetch(`/uploads/upload`, { method: "POST", body: formData });
      const data = await res.json();

      if (data.success) {
        if (maxImgs === 1) {
          setUploadedImages([data.url]);
        } else {
          setUploadedImages((prev) => {
            if (prev.length < maxImgs) return [...prev, data.url];
            return prev;
          });
        }
        setError("");
      } else {
        setError(data.message || "Upload failed");
      }
    } catch (err: any) {
      setError(err.message || "Connection error");
    } finally {
      setImageUploadLoading(false);
    }
  };

  const handleVideoUpload = async (file: File) => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    try {
      setVideoUploadLoading(true);
      const res = await authFetch(`/uploads/upload`, { method: "POST", body: formData });
      const data = await res.json();
      if (data.success) {
        setUploadedVideo(data.url);
        setError("");
      } else {
        setError(data.message || "Upload failed");
      }
    } catch (err: any) {
      setError(err.message || "Connection error");
    } finally {
      setVideoUploadLoading(false);
    }
  };

  const handleAudioUpload = async (file: File) => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    try {
      setAudioUploadLoading(true);
      const res = await authFetch(`/uploads/upload`, { method: "POST", body: formData });
      const data = await res.json();
      if (data.success) {
        setUploadedAudio(data.url);
        setError("");
      } else {
        setError(data.message || "Upload failed");
      }
    } catch (err: any) {
      setError(err.message || "Connection error");
    } finally {
      setAudioUploadLoading(false);
    }
  };

  const handleRemoveImage = (index: number) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
  };

  return {
    uploadedImages,
    setUploadedImages,
    imageUploadLoading,
    handleImageUpload,
    handleRemoveImage,
    uploadedVideo,
    setUploadedVideo,
    videoUploadLoading,
    handleVideoUpload,
    uploadedAudio,
    setUploadedAudio,
    audioUploadLoading,
    handleAudioUpload,
    error,
    setError,
  };
};
