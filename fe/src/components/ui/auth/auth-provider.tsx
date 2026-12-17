"use client";

import { useAuthStore } from "@/stores/authStore";
import { useEffect } from "react";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const getProfile = useAuthStore((state) => state.getProfile);
  const user = useAuthStore((state) => state.user);
  const _hasHydrated = useAuthStore((state) => state._hasHydrated);

  useEffect(() => {
    if (_hasHydrated && user) {
      getProfile();
    }
  }, [_hasHydrated]);

  return <>{children}</>;
}
