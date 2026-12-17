import { Calendar } from "lucide-react";

interface LegalLayoutProps {
  title: string;
  updatedAt: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

export default function LegalLayout({
  title,
  updatedAt,
  icon,
  children,
}: LegalLayoutProps) {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-blue-900/10 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 mt-10 container mx-auto px-4 max-w-4xl py-20 animate-in fade-in slide-in-from-bottom-5 duration-700">
        {/* Header */}
        <div className="mb-16 border-b border-white/10 pb-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/5 rounded-2xl border border-white/10 shadow-inner">
               {icon}
            </div>
            <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent tracking-tight">
              {title}
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500">
            <Calendar className="w-4 h-4" />
            <span>Last updated: {updatedAt}</span>
          </div>
        </div>

        {/* Content Area - Typography Styles */}
        <article
          className="prose prose-zinc prose-invert prose-lg max-w-none 
            prose-headings:font-black prose-headings:text-white prose-headings:tracking-tight
            prose-p:text-zinc-400 prose-p:leading-relaxed prose-p:font-medium
            prose-li:text-zinc-400 prose-strong:text-white prose-strong:font-black
            prose-a:text-cyan-400 prose-a:no-underline hover:prose-a:text-cyan-300 transition-colors
            prose-blockquote:border-l-cyan-500 prose-blockquote:bg-white/5 prose-blockquote:p-6 prose-blockquote:rounded-r-2xl prose-blockquote:not-italic"
        >
          {children}
        </article>
      </div>
    </div>
  );
}
