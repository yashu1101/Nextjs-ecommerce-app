"use client";
import AccessDenied from "@/components/access-denied/access-denied";
import LoadingScreen from "@/components/loader/loading-screen";
import { SkeletonAvatar } from "@/components/skeleton/skeleton";
import { useUser } from "@/hooks/useUser";
import { api } from "@/lib/axios";
import { CurrencyFormatter } from "@/lib/currency-formator";
import { useQuery } from "@tanstack/react-query";
import {
  IndianRupee,
  LayoutGridCircles,
  Package,
  ShoppingCart,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  // GET CURRENT USER

  const { data: user, isPending: isUserPending } = useUser();

  // DASHBOARD DATA HOOK

  const { data, isPending: isDashboardDataPending } = useQuery({
    queryKey: ["dashboardData", user?._id],
    enabled: !!user,
    queryFn: async () => {
      const res = await api.get("dashboard/data");
      return res?.data;
    },
  });

  return (
    <div className="w-full bg-white flex flex-col p-2.5 text-secondary-foreground ">
      <span className="font-bold text-2xl mb-5">Dashboard</span>
      <div className="grid gap-5 sm:grid-cols-3 grid-cols-1 tabular-nums ">
        <div className="flex-1 flex items-center gap-2.5 border   rounded-[10px] p-2">
          {isDashboardDataPending ? (
            <SkeletonAvatar></SkeletonAvatar>
          ) : (
            <>
              <Package stroke="green"></Package>
              <div>
                <span className="flex text-[14px]"> Total Products</span>
                <span className="font-bold text-[1.5rem] sm:text-[2rem]">
                  {data?.totalProduct}
                </span>
              </div>
            </>
          )}
        </div>

        <div className="flex-1 flex items-center gap-2.5 border  rounded-[10px] p-2">
          {isDashboardDataPending ? (
            <SkeletonAvatar></SkeletonAvatar>
          ) : (
            <>
              <LayoutGridCircles stroke="blue"></LayoutGridCircles>
              <div>
                <span className="flex text-[14px]"> Total Categories</span>
                <span className="font-bold text-[1.5rem] sm:text-[2rem]">
                  {data?.totalCategory}
                </span>
              </div>
            </>
          )}
        </div>
        <div className="flex-1 flex items-center gap-2.5 border  rounded-[10px] p-2">
          {isDashboardDataPending ? (
            <SkeletonAvatar></SkeletonAvatar>
          ) : (
            <>
              <ShoppingCart stroke="orange"></ShoppingCart>
              <div>
                <span className="flex text-[14px]"> Total Orders</span>
                <span className="font-bold text-[1.5rem] sm:text-[2rem]">
                  {data?.totalOrder}
                </span>
              </div>
            </>
          )}
        </div>
        <div className="flex-1 flex items-center gap-2.5 border  rounded-[10px] p-2">
          {isDashboardDataPending ? (
            <SkeletonAvatar></SkeletonAvatar>
          ) : (
            <>
              <IndianRupee stroke="red"></IndianRupee>
              <div>
                <span className="flex text-[14px]"> Total Revenue</span>
                <span className="font-bold text-[1.5rem] sm:text-[2rem] tabular-nums">
                  {CurrencyFormatter(data?.totalRevenue)}
                </span>
              </div>
            </>
          )}
        </div>
        <div className="flex-1 flex items-center gap-2.5 border  rounded-[10px] p-2">
          {isDashboardDataPending ? (
            <SkeletonAvatar></SkeletonAvatar>
          ) : (
            <>
              <User stroke="purple"></User>
              <div>
                <span className="flex text-[14px]"> Total User</span>
                <span className="font-bold text-[1.5rem] sm:text-[2rem]">
                  {data?.totalUser}
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
