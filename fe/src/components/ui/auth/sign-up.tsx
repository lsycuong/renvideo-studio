"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Mail,
  ArrowRight,
  Lock,
  EyeOff,
  Eye,
  User,
  CheckCircle2,
  ChevronLeft,
} from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { useAuthStore } from "@/stores/authStore";
import AuthWrapper from "./authWrapper";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";

interface FormProps {
  isModal?: boolean;
  onSuccess?: () => void;
  onSwitchMode?: () => void;
}

export default function FormSignUp({
  isModal = false,
  onSuccess,
  onSwitchMode,
}: FormProps) {
  const t = useTranslations("auth.sign_up");
  const router = useRouter();
  const sendVerificationCode = useAuthStore(
    (state) => state.sendVerificationCode,
  );
  const verifyCode = useAuthStore((state) => state.verifyCode);
  const register = useAuthStore((state) => state.register);
  const getProfile = useAuthStore((state) => state.getProfile);
  const loading = useAuthStore((state) => state.loading);
  const user = useAuthStore((state) => state.user);
  const isFetchingMe = useAuthStore((state) => state.isFetchingMe);
  const [agreed, setAgreed] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [otp, setOtp] = useState<string[]>(new Array(6).fill(""));
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (user && !isFetchingMe) router.replace("/home");
  }, [user, isFetchingMe, router]);

  const handleOtpChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return;
    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);
    if (element.value && index < 5) otpInputRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6).split("");
    if (pastedData.every((char) => !isNaN(Number(char)))) {
      const newOtp = [...otp];
      pastedData.forEach((val, i) => {
        if (i < 6) newOtp[i] = val;
      });
      setOtp(newOtp);
      otpInputRefs.current[Math.min(pastedData.length, 5)]?.focus();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null);
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [countdown]);

  const handleResendCode = async () => {
    if (countdown > 0 || loading) return;

    setError(null);
    const result = await sendVerificationCode(formData.email);
    if (result.success) {
      setCountdown(30);
      setOtp(new Array(6).fill(""));
    } else {
      setError(result.errors?.global || "Failed to resend verification code");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (step === 1) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
        return setError(t("errors.invalid_email"));
      const res = await sendVerificationCode(formData.email);
      if (res.success) {
        setStep(2);
        setCountdown(30);
      } else setError(res.errors?.global || t("errors.failed"));
    } else if (step === 2) {
      if (otp.join("").length !== 6) return setError(t("errors.otp_required"));
      const res = await verifyCode(formData.email, otp.join(""));
      if (res.success) setStep(3);
      else setError(res.errors?.global || t("errors.invalid_otp"));
    } else {
      if (!agreed) return setError(t("errors.terms_required"));
      if (formData.firstName.length < 2 || formData.lastName.length < 2)
        return setError(t("errors.name_short"));
      if (formData.password.length < 8)
        return setError(t("errors.password_short"));

      const res = await register({ ...formData }, otp.join(""));
      if (res.success) {
        await getProfile();
        if (isModal && onSuccess) onSuccess();
        else router.push("/home");
      } else setError(res.errors?.global || t("errors.failed"));
    }
  };

  return (
    <AuthWrapper
      title={
        step === 1
          ? t("step1_title")
          : step === 2
            ? t("step2_title")
            : t("step3_title")
      }
      subtitle={
        step === 1
          ? t("step1_subtitle")
          : step === 2
            ? t("step2_subtitle", { email: formData.email })
            : t("step3_subtitle")
      }
      footerText={step === 1 ? t("footer_text") : ""}
      footerActionText={step === 1 ? t("footer_action") : ""}
      footerLinkHref="/sign-in"
      isModal={isModal}
      onSwitchMode={
        step === 1 ? onSwitchMode : () => setStep((prev) => (prev - 1) as 1 | 2)
      }
      step={step}
      onSuccess={onSuccess}
    >
      <div className="relative overflow-hidden">
        <AnimatePresence mode="popLayout">
          {error && (
            <div className="p-3 mb-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center font-medium">
              {error}
            </div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <label className="text-[11px] font-black text-zinc-300 uppercase tracking-widest ml-1">
                    Email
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
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className="w-full bg-black/20 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/50 transition-all"
                      required
                      autoFocus
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="py-4"
              >
                <div
                  className="flex justify-center gap-2 mb-6"
                  onPaste={handlePaste}
                >
                  {otp.map((data, index) => (
                    <input
                      key={index}
                      type="text"
                      maxLength={1}
                      ref={(el) => void (otpInputRefs.current[index] = el)}
                      value={data}
                      onChange={(e) => handleOtpChange(e.target, index)}
                      onKeyDown={(e) => handleOtpKeyDown(e, index)}
                      className="w-10 h-12 md:w-12 md:h-14 border border-white/10 rounded-xl bg-black/30 text-center text-xl font-bold text-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none transition-all"
                    />
                  ))}
                </div>
                <div className="text-center">
                  <button
                    type="button"
                    disabled={countdown > 0 || loading}
                    onClick={handleResendCode}
                    className={`cursor-pointer text-xs font-bold transition-colors ${
                      countdown > 0
                        ? "text-zinc-600 cursor-not-allowed"
                        : "text-cyan-400 hover:text-cyan-300"
                    }`}
                  >
                    {countdown > 0
                      ? t("resend_wait", { seconds: countdown })
                      : `${t("resend_prompt")} ${t("resend_code")}`}
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="flex gap-4">
                  <div className="space-y-2 flex-1">
                    <label className="text-[11px] font-black text-zinc-300 uppercase tracking-widest ml-1">
                      First Name
                    </label>
                    <div className="relative group">
                      <User
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-cyan-400 transition-colors"
                        size={18}
                      />
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder={t("first_name")}
                        className="w-full bg-black/20 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/50 transition-all"
                        required
                        autoFocus
                      />
                    </div>
                  </div>
                  <div className="space-y-2 flex-1">
                    <label className="text-[11px] font-black text-zinc-300 uppercase tracking-widest ml-1">
                      Last Name
                    </label>
                    <div className="relative group">
                      <User
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-cyan-400 transition-colors"
                        size={18}
                      />
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder={t("last_name")}
                        className="w-full bg-black/20 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500/50 transition-all"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-black text-zinc-300 uppercase tracking-widest ml-1">
                    Password
                  </label>
                  <div className="relative group">
                    <Lock
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-300 group-focus-within:text-purple-400 transition-colors"
                      size={18}
                    />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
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
                <div className="flex items-start gap-3 px-1 py-3 group">
                  <div className="relative flex items-center h-5">
                    <input
                      id="terms"
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="peer sr-only"
                    />
                    <div
                      onClick={() => setAgreed(!agreed)}
                      className={`
        w-5 h-5 rounded-get border-2 rounded -mt-1 -mr-1 rounded-md cursor-pointer transition-all duration-200
        flex items-center justify-center
        ${
          agreed
            ? "bg-cyan-500 border-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
            : "bg-white/5 border-white/10 group-hover:border-white/20"
        }
      `}
                    >
                      <AnimatePresence>
                        {agreed && (
                          <motion.svg
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            className="w-3.5 h-3.5 text-black font-bold"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </motion.svg>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <label
                    htmlFor="terms"
                    className={`text-xs leading-tight cursor-pointer select-none transition-colors duration-200 ${
                      error && !agreed ? "text-zinc-300" : "text-zinc-300"
                    }`}
                  >
                    {t.rich("terms_text", {
                      terms: (chunks) => (
                        <a
                          href="/terms-of-service"
                          target="_blank"
                          className="text-cyan-400 mx-1 hover:text-cyan-200 underline decoration-zinc-700 underline-offset-4 transition-all"
                        >
                          {chunks}
                        </a>
                      ),
                      privacy: (chunks) => (
                        <a
                          href="/privacy-policy"
                          target="_blank"
                          className="text-cyan-400 mx-1 hover:text-cyan-200 underline decoration-zinc-700 underline-offset-4 transition-all"
                        >
                          {chunks}
                        </a>
                      ),
                    })}
                  </label>
                </div>

                {/* Hiển thị lỗi khi chưa tick vào checkbox */}
                {!agreed && error && (
                  <p className="text-red-500 -mt-5 ml-1 text-xs">
                    {t("sign_up.error_accept_terms")}
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
          <button
            type="submit"
            disabled={loading || (step === 3 && !agreed)}
            className="w-full cursor-pointer relative group overflow-hidden py-4 rounded-2xl transition-all active:scale-[0.98] disabled:opacity-50 disabled:grayscale-[0.5] disabled:cursor-not-allowed"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600" />
            <div className="relative flex items-center justify-center gap-2">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span className="text-white font-black text-sm uppercase tracking-[0.2em]">
                    {step === 1
                      ? t("continue_btn")
                      : step === 2
                        ? t("verify_btn")
                        : t("complete_btn")}
                  </span>
                  {step === 3 ? (
                    <CheckCircle2
                      size={18}
                      className="text-white group-hover:scale-110 transition-transform"
                    />
                  ) : (
                    <ArrowRight
                      size={18}
                      className="text-white group-hover:translate-x-1 transition-transform"
                    />
                  )}
                </>
              )}
            </div>
          </button>

          {step > 1 && (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev - 1) as 1 | 2)}
              className="w-full cursor-pointer py-2 text-xs text-zinc-300 hover:text-white transition-colors flex items-center justify-center gap-1"
            >
              <ChevronLeft size={14} /> Back
            </button>
          )}
        </form>
      </div>
    </AuthWrapper>
  );
}
