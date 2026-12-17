import { ChevronLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import FormSignUp from "../../../../components/common/auth/sign-up";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-[#030303] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px), radial-gradient(#ffffff 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
            backgroundPosition: "0 0, 20px 20px",
            maskImage:
              "radial-gradient(ellipse at center, black, transparent 80%)",
          }}
        />
      </div>

      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-cyan-500/20 blur-[140px] rounded-full z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-purple-600/15 blur-[140px] rounded-full z-0" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-radial-gradient from-white/[0.03] to-transparent blur-3xl pointer-events-none" />

      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] brightness-150 contrast-150 pointer-events-none z-0" />

      <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent opacity-50" />
      <div className="absolute top-3/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/10 to-transparent opacity-50" />
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />

      <div className="my-20 lg:my-10">
        <FormSignUp />
      </div>

      <Link
        href="/home"
        className="absolute top-6 left-6 flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
      >
        <ChevronLeft size={20} />
        <span className="text-xs font-bold uppercase tracking-widest">
          Home
        </span>
      </Link>
    </div>
  );
}
