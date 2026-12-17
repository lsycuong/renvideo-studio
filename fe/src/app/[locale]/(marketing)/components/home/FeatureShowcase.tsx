// components/home/FeatureShowcase.tsx
import { Wand2, Zap, Layers, Maximize2, MoveRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

export default function FeatureShowcase() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Background Glow trang trí */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[128px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Sức mạnh vô hạn cho <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Trí tưởng tượng của bạn.
            </span>
          </h2>
          <p className="text-lg text-gray-400">
            Bộ công cụ toàn diện giúp bạn kiểm soát từng pixel, từ ý tưởng sơ
            khai đến tác phẩm điện ảnh hoàn chỉnh.
          </p>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[300px] md:auto-rows-[350px]">
          {/* Card 1: Text to Video (Lớn nhất - chiếm 8 cột) */}
          <div className="group md:col-span-8 relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-500">
            <div className="absolute inset-0 z-0">
              {/* Thay bằng video demo Text-to-video của bạn */}
              <div className="w-full h-full bg-gradient-to-br from-gray-900 via-purple-900/40 to-black group-hover:scale-105 transition-transform duration-700" />
              {/* Giả lập Video overlay */}
              <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black via-black/80 to-transparent p-8 flex flex-col justify-end">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-white/10 backdrop-blur-md">
                    <Wand2 className="w-5 h-5 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Text to Video
                  </h3>
                </div>
                <p className="text-gray-400 max-w-lg mb-4">
                  Nhập prompt và xem AI biến ngôn từ thành những thước phim 4K
                  sống động với độ chính xác vật lý cao.
                </p>
                <div className="inline-flex items-center text-sm font-medium text-purple-400 group-hover:text-purple-300">
                  Thử ngay{" "}
                  <MoveRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Image to Video (Nhỏ - chiếm 4 cột) */}
          <div className="group md:col-span-4 relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-cyan-900/20 to-black group-hover:scale-105 transition-transform duration-700"></div>
            <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
              <div className="p-2 w-fit rounded-lg bg-white/10 backdrop-blur-md">
                <Layers className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Image to Video
                </h3>
                <p className="text-sm text-gray-400">
                  Thổi hồn vào ảnh tĩnh. Tạo chuyển động điện ảnh từ bất kỳ bức
                  ảnh nào.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3: Real-time Generation (Nhỏ - chiếm 4 cột) */}
          <div className="group md:col-span-4 relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-500">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-500/10 via-gray-900 to-black"></div>
            <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
              <div className="p-2 w-fit rounded-lg bg-white/10 backdrop-blur-md">
                <Zap className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Tốc độ tia chớp
                </h3>
                <p className="text-sm text-gray-400">
                  Render video nhanh gấp 10x so với các model truyền thống nhờ
                  kiến trúc mới.
                </p>
              </div>
            </div>
          </div>

          {/* Card 4: 4K Upscale (Lớn vừa - chiếm 8 cột) */}
          <div className="group md:col-span-8 relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-500 flex flex-col md:flex-row">
            <div className="md:w-1/2 p-8 flex flex-col justify-center z-10 relative">
              <div className="mb-4 p-2 w-fit rounded-lg bg-white/10 backdrop-blur-md">
                <Maximize2 className="w-5 h-5 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                AI Upscale lên 8K
              </h3>
              <p className="text-gray-400 mb-6">
                Video sắc nét đến từng chi tiết. Công nghệ nội suy và siêu phân
                giải giúp video của bạn sẵn sàng cho màn ảnh rộng.
              </p>
              <Link
                href="/app"
                className="w-fit px-5 py-2 rounded-full bg-white/10 hover:bg-white text-white hover:text-black font-medium transition-all text-sm"
              >
                Khám phá AI
              </Link>
            </div>
            <div className="md:w-1/2 h-full bg-white/5 relative overflow-hidden">
              {/* Giả lập hiệu ứng so sánh Before/After */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center opacity-50 group-hover:scale-105 transition-transform duration-700"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/50 backdrop-blur-sm px-3 py-1 rounded border border-white/20 text-xs text-white">
                Upscaled Preview
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
