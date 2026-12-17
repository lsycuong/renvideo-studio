"use client";

import React from "react";

/**
 * Với mô hình AI SaaS tích hợp, thay vì "Trusted by" (thường cần bằng chứng pháp lý),
 * chúng ta sử dụng "Powered by" hoặc "Harnessing the power of" để khoe các Model AI đỉnh nhất.
 * Điều này vừa trung thực, vừa tạo niềm tin cực mạnh về chất lượng output.
 */
export default function TrustedBy() {
  // Danh sách các Model AI hàng đầu mà hệ thống của anh đang tích hợp hoặc hỗ trợ
  const aiModels = [
    "Sora",
    "Kling AI",
    "Luma Dream Machine",
    "Runway",
    "Hailuo AI",
    "Stable Video",
  ];

  return (
    <section className="py-10 bg-black border-b border-white/5">
      <div className="container mx-auto px-4 text-center">
        {/* Thay đổi text để phản ánh đúng bản chất kỹ thuật của hệ thống đa model */}
        <p className="text-sm text-white/40 font-mono mb-8 uppercase tracking-widest">
          Powered by world-class AI models
        </p>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 grayscale opacity-40 hover:opacity-100 transition-opacity duration-500">
          {aiModels.map((model) => (
            <div key={model} className="group flex items-center justify-center">
              <span className="text-lg md:text-xl font-semibold text-white/50 group-hover:text-white transition-colors cursor-default select-none">
                {model}
              </span>
            </div>
          ))}
        </div>

        {/* Tip: Một dòng chú thích nhỏ để tăng tính chuyên nghiệp */}
        <p className="mt-6 text-[10px] text-white/20 font-sans italic">
          All trademarks belong to their respective owners. OMni AI integrates
          these models to provide the best output.
        </p>
      </div>
    </section>
  );
}
