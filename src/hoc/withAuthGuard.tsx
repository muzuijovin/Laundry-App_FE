"use client";

import { ComponentType, useEffect } from "react";
import { useRouter } from "next/navigation";
import AccessDeniedCard from "@/components/shared/AccessDeniedCard";
import PageLoader from "@/components/shared/PageLoader";
import type { Role } from "@/constants/roles";
import { useAuthStore } from "@/stores/auth.store";

// Jeda sebelum user dialihkan ke landing page (ms)
const REDIRECT_DELAY = 3000;

const DENIED_COPY = {
  guest: {
    title: "Login Required",
    message: "Please log in to open this page. Redirecting you to the home page...",
  },
  forbidden: {
    title: "Access Denied",
    message: "You don't have permission to open this page. Redirecting you to the home page...",
  },
};

type AppRouter = ReturnType<typeof useRouter>;

function useDelayedRedirect(shouldRedirect: boolean, router: AppRouter) {
  useEffect(() => {
    if (!shouldRedirect) return;
    const timer = setTimeout(() => router.replace("/"), REDIRECT_DELAY);
    return () => clearTimeout(timer);
  }, [shouldRedirect, router]);
}

export default function withAuthGuard<P extends object>(
  WrappedComponent: ComponentType<P>,
  allowedRoles: readonly Role[],
) {
  function AuthGuardComponent(props: P) {
    const router = useRouter();
    const role = useAuthStore((state) => state.role);
    const isChecked = useAuthStore((state) => state.isChecked);
    const isAuthorized = allowedRoles.some((allowed) => allowed === role);

    // tunggu hasil GET /auth/me dulu, jangan redirect selagi session masih dicek
    useDelayedRedirect(isChecked && !isAuthorized, router);

    if (!isChecked) return <PageLoader />;
    if (isAuthorized) return <WrappedComponent {...props} />;
    const copy = DENIED_COPY[role ? "forbidden" : "guest"];
    return <AccessDeniedCard {...copy} onBack={() => router.replace("/")} />;
  }

  AuthGuardComponent.displayName = `withAuthGuard(${WrappedComponent.displayName ?? WrappedComponent.name})`;
  return AuthGuardComponent;
}
