"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import FormSignUp from "./sign-up";
import FormSignIn from "./sign-in";
interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialView?: "signin" | "signup";
}
export default function AuthModal({
  isOpen,
  onClose,
  initialView = "signup",
}: AuthModalProps) {
  const [view, setView] = useState(initialView);

  useEffect(() => {
    if (isOpen) setView(initialView);
  }, [isOpen, initialView]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.4, bounce: 0 }}
            className="relative w-full max-w-[440px] z-10"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={view}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                {" "}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 cursor-pointer p-1.5 bg-white/10 hover:bg-white/20 text-zinc-400 hover:text-white rounded-full transition-all backdrop-blur-sm z-50"
                >
                  <X size={16} />
                </button>
                {view === "signup" ? (
                  <FormSignUp
                    isModal={true}
                    onSuccess={onClose}
                    onSwitchMode={() => setView("signin")}
                  />
                ) : (
                  <FormSignIn
                    isModal={true}
                    onSuccess={onClose}
                    onSwitchMode={() => setView("signup")}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
