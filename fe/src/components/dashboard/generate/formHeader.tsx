interface FormHeaderProps {
  activeConfig: any;
}

export default function FormHeader({ activeConfig }: FormHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/10 flex items-center justify-center shadow-inner">
        <activeConfig.icon className="w-5 h-5 text-cyan-400" />
      </div>
      <div>
        <h2 className="font-bold text-sm lg:text-base text-zinc-200 uppercase tracking-widest flex items-center">
          {activeConfig.title}
        </h2>
        <p className="text-[10px] text-zinc-300 font-medium line-clamp-1">
          {activeConfig.description}
        </p>
      </div>
    </div>
  );
}
