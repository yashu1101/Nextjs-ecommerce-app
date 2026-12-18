"use client";
import { LoginForm } from "@/components/auth/login-form";
import LoadingScreen from "@/components/loader/loading-screen";
import { useUser } from "@/hooks/useUser";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LoginPage() {
  const router = useRouter();
  const { data: user, isPending } = useUser();

  // IF ALLREADY LOGGED IN REDIRECT TO HOME PAGE OR ADMIN DASHBOARD  

 useEffect(() => {
  if (!isPending && user) {
    router.replace(user.role === "admin" ? "/admin" : "/");
  }
}, [user, isPending, router]);

  // LOADING SCREEN

  if (isPending) {
    return <LoadingScreen></LoadingScreen>;
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <LoginForm />
      </div>
    </div>
  );
}
