"use client";
import OrderSummary from "@/components/checkout/order-summary";
import LoadingScreen from "@/components/loader/loading-screen";
import { useUser } from "@/hooks/useUser";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function CheckoutCart() {
  const router = useRouter();
  const { data: user, isPending } = useUser();
  // IF USER NOT LOGGED IN, REDIRECT TO LOGIN PAGE
  useEffect(() => {
    if (!user && !isPending) {
      router.replace("/auth/login");
    }
  }, [user, isPending, router]);

  if (isPending || !user) {
    return <LoadingScreen></LoadingScreen>;
  }
  return (
    <div className="flex w-full justify-center text-secondary-foreground ">
      <div className="flex flex-col p-2.5 gap-2.5 w-full max-w-150">
        <OrderSummary></OrderSummary>
      </div>
    </div>
  );
}
