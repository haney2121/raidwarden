"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { fetchUserSessionClient } from "@/lib/session";

interface AuthWrapperProps {
  children: React.ReactNode;
}

export default function AuthWrapper({ children }: AuthWrapperProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Skip auth check for login page
        if (pathname === "/login") {
          setIsAuthenticated(true);
          setIsLoading(false);
          return;
        }

        const sessionData = await fetchUserSessionClient();
        if (sessionData && sessionData.user) {
          setIsAuthenticated(true);
        } else {
          // Not authenticated, redirect to login
          router.push("/login");
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        // On error, redirect to login
        router.push("/login");
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [pathname, router]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          fontSize: "18px",
        }}
      >
        Loading...
      </div>
    );
  }

  // Only render children if authenticated (or on login page)
  if (isAuthenticated || pathname === "/login") {
    return <>{children}</>;
  }

  // This shouldn't render due to redirect, but just in case
  return null;
}
