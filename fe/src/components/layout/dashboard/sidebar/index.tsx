import { useState, useCallback, useEffect, useRef } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useFeatures } from "@/hooks/useFeatures";
import SidebarMini from "./sidebarMini";
import SidebarExpanded from "./sidebarExpanded";

export default function Sidebar({
  activeFeature,
  setActiveFeature,
  sidebarCollapsed,
  setSidebarCollapsed,
}: any) {
  const { allFeatures } = useFeatures();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [mode, setMode] = useState<"video" | "image">("video");

  // Ref để theo dõi vùng của Sidebar Expanded
  const expandedSidebarRef = useRef<HTMLDivElement>(null);

  const handleFeatureClick = useCallback(
    (id: string) => {
      setActiveFeature(id);
      setSidebarCollapsed(true);

      const params = new URLSearchParams(searchParams.toString());
      params.set("target", id);
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, pathname, router, setActiveFeature, setSidebarCollapsed],
  );

  // Xử lý Click Outside bằng Ref (Chính xác hơn Overlay click)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      // Nếu Sidebar đang mở và click không nằm trong Sidebar Ref
      if (
        !sidebarCollapsed &&
        expandedSidebarRef.current &&
        !expandedSidebarRef.current.contains(target)
      ) {
        // Kiểm tra xem có click vào MegaMenu Portal không
        const isPortal = document
          .getElementById("mega-menu-portal")
          ?.contains(target);

        if (!isPortal) {
          setSidebarCollapsed(true);
        }
      }
    };

    if (!sidebarCollapsed) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [sidebarCollapsed, setSidebarCollapsed]);

  return (
    <>
      <SidebarMini
        mode={mode}
        setMode={setMode}
        allFeatures={allFeatures}
        activeFeature={activeFeature}
        onFeatureClick={handleFeatureClick}
      />

      <AnimatePresence>
        {!sidebarCollapsed && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[999] pointer-events-none"
              style={{ top: "64px" }}
            />

            {/* Container của Sidebar Expanded */}
            <motion.div
              ref={expandedSidebarRef}
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 w-56 h-[calc(100vh-64px)] z-[999] flex flex-col shadow-[20px_0_50px_rgba(0,0,0,0.5)]"
              style={{ top: "64px" }}
            >
              <SidebarExpanded
                activeFeature={activeFeature}
                setActiveFeature={setActiveFeature}
                onFeatureClick={handleFeatureClick}
                onClose={() => setSidebarCollapsed(true)}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
