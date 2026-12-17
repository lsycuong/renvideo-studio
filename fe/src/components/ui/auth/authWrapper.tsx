"use client";

import { ReactNode } from "react";
import { Link, useRouter } from "@/i18n/navigation";
import { useAuthStore } from "@/stores/authStore";
import { useGoogleLogin } from "@react-oauth/google";

interface AuthWrapperProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  step?: number;
  footerText: string;
  footerActionText: string;
  onSwitchMode?: () => void;
  footerLinkHref: string;
  isModal?: boolean;
  onSuccess?: () => void;
  onBeforeGoogleLogin?: () => void;
}

export default function AuthWrapper({
  title,
  subtitle,
  children,
  step,
  footerText,
  footerActionText,
  onSwitchMode,
  footerLinkHref,
  isModal,
  onSuccess,
  onBeforeGoogleLogin,
}: AuthWrapperProps) {
  const router = useRouter();
  const loginWithGoogle = useAuthStore((state) => state.loginWithGoogle);
  const getProfile = useAuthStore((state) => state.getProfile);
  const loading = useAuthStore((state) => state.loading);

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      if (onBeforeGoogleLogin) onBeforeGoogleLogin();
      const result = await loginWithGoogle(tokenResponse.access_token);

      if (result.success) {
        await getProfile();

        if (isModal && onSuccess) {
          onSuccess();
        } else {
          router.push("/home");
        }
      } else {
        alert(result.errors?.global || "Google login failed");
      }
    },
    onError: (error) => {
      console.error("Google Login Error:", error);
    },
  });

  return (
    <div className="lg:w-[500px] max-w-full mx-auto">
      <div
        className={`
          bg-zinc-900/40 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl ring-1 ring-white/5
          flex flex-col
          ${isModal ? "max-h-[85vh] overflow-y-auto no-scrollbar" : ""} 
        `}
      >
        <div className="p-8">
          <div className="flex flex-col items-center mb-6">
            <h2 className="text-3xl font-bold text-white tracking-tight">
              {title}
            </h2>
            <p className="text-zinc-300 mt-2 text-sm text-center">{subtitle}</p>
          </div>

          {(!step || step < 2) && (
            <>
              <div className="grid grid-cols-1 gap-4 mb-8">
                <button
                  onClick={() => handleGoogleLogin()}
                  disabled={loading}
                  className="flex cursor-pointer items-center justify-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white text-sm font-semibold hover:bg-white/10 transition-all active:scale-95 shadow-sm group disabled:opacity-50"
                >
                  <svg
                    className="w-5 h-5 group-hover:scale-110 transition-transform"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="#EA4335"
                      d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115Z"
                    />
                    <path
                      fill="#34A853"
                      d="M16.04 18.013c-1.09.596-2.346.911-3.696.911-3.045 0-5.74-2.023-6.906-4.832L1.313 17.15c1.943 4.14 6.137 7.012 11.03 7.012 3.132 0 5.992-1.036 8.216-2.82l-4.52-3.329Z"
                    />
                    <path
                      fill="#4285F4"
                      d="M23.63 12.18c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.43 3.59l4.52 3.33c2.64-2.43 4.16-6.01 4.16-9.84Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.438 14.092a7.11 7.11 0 0 1-.364-2.25c0-.79.13-1.55.364-2.25L1.412 6.477A11.962 11.962 0 0 0 0 12c0 2.015.485 3.916 1.343 5.592l4.095-3.5Z"
                    />
                  </svg>
                  <span>{loading ? "Connecting..." : "Google"}</span>
                </button>

                {/* <button className="flex items-center justify-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white text-sm font-semibold hover:bg-white/10 transition-all active:scale-95 shadow-sm group">
              <svg
                className="w-5 h-5 text-[#1877F2] fill-current group-hover:scale-110 transition-transform"
                viewBox="0 0 24 24"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span>Facebook</span>
            </button> */}
              </div>
              <div className="relative mb-6">
                <div
                  className="absolute inset-0 flex items-center"
                  aria-hidden="true"
                >
                  <div className="w-full border-t border-white/5"></div>
                </div>
                <div className="relative flex justify-center text-[10px] uppercase">
                  <span className="bg-transparent px-4 backdrop-blur-sm text-zinc-300 font-black tracking-[0.2em]">
                    Or continue with Email
                  </span>
                </div>
              </div>
            </>
          )}

          {children}

          <p className="text-center mt-8 text-zinc-300 text-sm">
            {footerText}{" "}
            {isModal && onSwitchMode ? (
              <button
                type="button"
                onClick={onSwitchMode}
                className="ml-1 cursor-pointer font-bold text-cyan-400 hover:underline transition-colors"
              >
                {footerActionText}
              </button>
            ) : (
              <Link
                href={footerLinkHref}
                className="ml-1 font-bold text-cyan-400 hover:underline transition-colors"
              >
                {footerActionText}
              </Link>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
