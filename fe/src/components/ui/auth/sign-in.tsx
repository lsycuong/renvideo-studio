"use client";

import React, { useState, useEffect } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { useAuthStore } from "@/stores/authStore";
import AuthWrapper from "./authWrapper";
import { useTranslations } from "next-intl";

export default function FormSignIn({
  isModal = false,
  onSuccess,
  onSwitchMode,
}: any) {
  const t = useTranslations("auth.sign_in");
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const loading = useAuthStore((state) => state.loading);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const user = useAuthStore((state) => state.user);
  const isFetchingMe = useAuthStore((state) => state.isFetchingMe);

  useEffect(() => {
    if (user && !isFetchingMe) router.replace("/home");
  }, [user, isFetchingMe, router]);

  if (isFetchingMe) return <div className="text-white">Loading...</div>;

  const validateFrontend = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError(t("errors.invalid_email"));
      return false;
    }
    if (formData.password.length < 8) {
      setError(t("errors.password_short"));
      return false;
    }
    return true;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!validateFrontend()) return;

    const result = await login(formData.email, formData.password);
    if (result.success) {
      if (isModal && onSuccess) onSuccess();
      else router.push("/home");
    } else {
      setError(result.errors?.global || t("errors.failed"));
    }
  };

  return (
    <AuthWrapper
      title={t("title")}
      subtitle={t("subtitle")}
      footerText={t("footer_text")}
      footerActionText={t("footer_action")}
      footerLinkHref="/sign-up"
      isModal={isModal}
      onSwitchMode={onSwitchMode}
      onSuccess={onSuccess}
    >
      {error && (
        <div className="mb-6 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-5">
        <div className="space-y-2">
          <label className="text-[11px] font-black text-zinc-300 uppercase tracking-widest ml-1">
            {t("email_label")}
          </label>
          <div className="relative group">
            <Mail
              className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-cyan-400 transition-colors"
              size={18}
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="name@company.com"
              className="w-full bg-black/20 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/50 transition-all"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center px-1">
            <label className="text-[11px] font-black text-zinc-300 uppercase tracking-widest">
              {t("password_label")}
            </label>
            <Link
              href="/forgot"
              className="text-[11px] font-bold text-cyan-500 hover:text-cyan-400 uppercase"
            >
              {t("forgot_password")}
            </Link>
          </div>
          <div className="relative group">
            <Lock
              className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-purple-400 transition-colors"
              size={18}
            />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              placeholder="••••••••"
              className="w-full bg-black/20 border border-white/10 rounded-2xl py-3.5 pl-12 pr-12 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500/50 transition-all"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-300 hover:text-white transition-colors"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full cursor-pointer relative group overflow-hidden py-4 rounded-2xl transition-all active:scale-[0.98] mt-4 disabled:opacity-50"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600" />
          <div className="relative flex items-center justify-center gap-2">
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span className="text-white font-black text-sm uppercase tracking-[0.2em]">
                  {t("submit_btn")}
                </span>
                <ArrowRight
                  size={18}
                  className="text-white group-hover:translate-x-1 transition-transform"
                />
              </>
            )}
          </div>
        </button>
      </form>
    </AuthWrapper>
  );
}
