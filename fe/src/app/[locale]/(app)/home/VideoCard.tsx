"use client";

import React from "react";

interface VideoCardProps {
  video: {
    title: string;
    videoUrl: string;
    discountTag?: string;
    viewCount: string;
  };
}

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  return (
    // Đã loại bỏ 'mb-3'. Khoảng cách sẽ do parent flex gap quản lý.
    <div className="relative w-full overflow-hidden rounded-2xl bg-zinc-900 group shadow-lg ">
      <video
        src={video.videoUrl}
        autoPlay
        muted
        loop
        playsInline
        // Đảm bảo video hiển thị block và scale đúng tỷ lệ
        className="block w-full h-auto object-cover bg-black"
      />

      {/* Overlay: Discount Tag */}
      {video.discountTag && (
        <div className="absolute top-3 left-3 z-2 bg-[#FF0080] text-white text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1 shadow-lg backdrop-blur-sm">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
            <path d="M12.76 3.76a2 2 0 0 1 2.82 0l5.66 5.66a2 2 0 0 1 0 2.82l-7.07 7.07a2 2 0 0 1-2.83 0L3.7 11.66a2 2 0 0 1 0-2.83l7.07-7.07Z" />
          </svg>
          {video.discountTag}
        </div>
      )}

      {/* Overlay: Views */}
      <div className="absolute top-3 right-3 z-2 bg-black/40 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-full flex items-center gap-1 border border-white/10">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-3 h-3 text-pink-500"
        >
          <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5z" />
        </svg>
        {video.viewCount}
      </div>

      {/* Overlay: Bottom Gradient & Title */}
      {/* Thêm hiệu ứng hover để overlay tối hơn khi di chuột vào */}
      <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20 pointer-events-none z-10" />

      <div className="absolute bottom-0 left-0 right-0 p-4 z-2 bg-gradient-to-t from-black/90 via-black/40 to-transparent pt-12">
        <h3 className="text-white text-xs font-black tracking-widest uppercase text-center leading-tight drop-shadow-md">
          {video.title}
        </h3>
      </div>
    </div>
  );
};

export default VideoCard;
