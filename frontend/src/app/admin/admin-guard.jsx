"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/useUser";
import AccessDenied from "@/components/access-denied/access-denied";
import LoadingScreen from "@/components/loader/loading-screen";

export default function AdminGuard({ children }) {
  const router = useRouter();
  const { data: user, isPending: isUserPending, isFetching } = useUser();
  
  useEffect(() => {
    if (!isUserPending && !isFetching && !user) {
      router.replace("/auth/login");
    }
  }, [user, isUserPending, isFetching, router]);
  
  if (isUserPending || isFetching || !user) {
    return <LoadingScreen />;
  }

  if (user.role !== "admin") {
    return <AccessDenied />;
  }

  
  return <>{children}</>;
}