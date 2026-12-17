"use client";

import { useState, useEffect, useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Sidebar from "@/components/layout/dashboard/sidebar";
import SidebarStatic from "@/components/layout/dashboard/sidebar/SidebarStatic";
import MobileSidebar from "@/components/layout/dashboard/sidebar/mobileSidebar";
import Header from "@/components/layout/dashboard/header";
import AuthModal from "@/components/ui/auth/authModal";
import { useAuthStore } from "@/stores/authStore";
import { useFormStore } from "@/stores/formStore";
import SubscriptionModal from "@/components/dashboard/subscriptionModal/index";
import SelectorVoice from "@/components/dashboard/generate/selectorVoice";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeFeature = useFormStore((state) => state.activeFeature);
  const setActiveFeature = useFormStore((state) => state.setActiveFeature);

  const [isMounted, setIsMounted] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);

  const isAppPage = /^\/(?:[a-z]{2}\/)?app(?:\/.*)?$/.test(pathname);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleFeatureClick = useCallback(
    (id: string) => {
      setActiveFeature(id);

      if (isAppPage) {
        setSidebarCollapsed(true);
      }

      const params = new URLSearchParams(searchParams.toString());
      params.set("target", id);
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, pathname, router, setActiveFeature, isAppPage],
  );

  return (
    <div className="flex flex-col h-screen bg-[var(--background)] text-white overflow-hidden text-zinc-300">
      {isAppPage ? (
        <Header
          setSidebarCollapsed={setSidebarCollapsed}
          sidebarCollapsed={sidebarCollapsed}
        />
      ) : (
        <Header bgHome={true} />
      )}

      <div className="flex flex-1 overflow-hidden w-full relative">
        {isAppPage ? (
          <Sidebar
            sidebarCollapsed={sidebarCollapsed}
            setSidebarCollapsed={setSidebarCollapsed}
            setActiveFeature={setActiveFeature}
            activeFeature={activeFeature}
          />
        ) : (
          <SidebarStatic
            activeFeature={activeFeature}
            setActiveFeature={setActiveFeature}
            onFeatureClick={handleFeatureClick}
          />
        )}

        <MobileSidebar
          activeFeature={activeFeature}
          setActiveFeature={setActiveFeature}
        />

        {/* Nội dung chính */}
        <main
          className={`flex-1 overflow-y-auto custom-scrollbar relative z-0 ${isAppPage ? "bg-[var(--background)]" : "bg-[var(--bgHome)] "}`}
        >
          <div className="w-full">{children}</div>
        </main>
      </div>

      <AppModals isMounted={isMounted} />
    </div>
  );
}

// Client-only Modals to avoid Hydration Mismatch
function AppModals({ isMounted }: { isMounted: boolean }) {
  const showAuthModal = useAuthStore((state) => state.showAuthModal);
  const closeAuthModal = useAuthStore((state) => state.closeAuthModal);
  const showSubModal = useAuthStore((state) => state.showSubModal);
  const closeSubModal = useAuthStore((state) => state.closeSubModal);

  if (!isMounted) return null;

  return (
    <>
      <AuthModal isOpen={showAuthModal} onClose={closeAuthModal} />
      <SubscriptionModal isOpen={showSubModal} onClose={closeSubModal} />
      <SelectorVoice />
    </>
  );
}
