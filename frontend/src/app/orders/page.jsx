"use client";
import Navbar from "@/components/navbar/navbar";
import OrderCard from "@/components/card/order-card";
import { useOrderSingle } from "@/hooks/useOrder";
import { useUser } from "@/hooks/useUser";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import LoadingScreen from "@/components/loader/loading-screen";
import { BrushCleaning } from "lucide-react";

export default function Orders() {
  const router = useRouter();
  // GET CURRENT USER

  const { data: user, isPending } = useUser();

  useEffect(() => {
    if (!user && !isPending) {
      router.replace("/auth/login");
    }
  });

  // FETCH ORDERS

  const { data: orders, isOrdersPending } = useOrderSingle();

  // LOADING SCREEN

  if (isPending || !user) {
    return <LoadingScreen></LoadingScreen>;
  }

  console.log(orders);
  return (
    <div className="flex w-full">
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar></Navbar>
      </div>
      {isOrdersPending ? (
        <LoadingScreen></LoadingScreen>
      ) : !orders || orders?.length === 0 ? (
        <div className="flex flex-col w-full h-screen justify-center items-center">
          <div className="flex flex-col items-center justify-center bg-white rounded-full p-[30px] sm:p-[50px] shadow-[0px_0px_10px_#b1b1b100]">
            <BrushCleaning className="w-[30px] " size={30}></BrushCleaning>
            <span className="text-foreground  text-[1rem]  font-semibold">
              Order is empty
            </span>
          </div>
        </div>
      ) : (
        <div className="flex w-full flex-col p-2.5 py-20 gap-2.5 text-secondary-foreground">
          {orders?.map((order) => {
            return (
              <OrderCard
                key={order?._id}
                orderId={order?._id}
                productId={order?.items[0]?.product?._id}
                src={order?.items[0]?.product?.thumbnail}
                quantity={order?.items?.length}
                orderStatus={order?.status}
                price={order?.totalPrice}
                deliveryDate={order?.deliveryDate}
                updatedAt={order?.updatedAt}
                ></OrderCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
