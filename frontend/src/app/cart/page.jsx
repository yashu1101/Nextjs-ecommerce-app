"use client";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/navbar/navbar";
import { useUser } from "@/hooks/useUser";
import { useCart } from "@/hooks/useCart";
import CartCard from "@/components/card/cart-card";
import {
  useDecreaseCart,
  useDeleteCart,
  useIncreaseCart,
} from "@/hooks/useCartAction";
import { toast } from "@/components/ui/toast";
import LoadingScreen from "@/components/loader/loading-screen";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { BrushCleaning, Ghost } from "lucide-react";
import { CurrencyFormatter } from "@/lib/currency-formator";

export default function Cart() {
  const router = useRouter();
  // CHECK CURRENT USER
  const { data: user, isPending } = useUser();

  // FETCH CART PRODUCT HOOK

  const { data: cartItem, isPending: isCartItemPending } = useCart();

  // CART ITEM QUANTITY ACTION HOOK

  const { mutate: IncreaseCartItemMutate, isPending: isIncreasePending } =
    useIncreaseCart();
  const { mutate: DecreaseCartItemMutate, isPending: isDecreasePending } =
    useDecreaseCart();

  // IF USER NOT LOGGED IN, REDIRECT TO LOGIN PAGE
  useEffect(() => {
    if (!user && !isPending) {
      router.replace("/auth/login");
    }
  }, [user, isPending, router]);

  if (isPending || !user) {
    return <LoadingScreen></LoadingScreen>;
  }

  // HANDLE INCREASE CART ITEM QUANTITY
  const handleIncreaseCartQuantity = (productId) => {
    IncreaseCartItemMutate(productId, {
      onSuccess: () => {
        toast.add({
          type: "success",
          title: "Quantity Increased.",
        });
      },
    });
  };
  // HANDLE DECREASE CART ITEM QUANTITY
  const handleDecreaseCartQuantity = (productId) => {
    DecreaseCartItemMutate(productId, {
      onSuccess: () => {
        toast.add({
          type: "success",
          title: "Quantity Decreased.",
        });
      },
    });
  };

  return (
    <div className="flex w-full">
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar></Navbar>
      </div>
      {isCartItemPending ? (
        <LoadingScreen></LoadingScreen>
      ) : !cartItem || cartItem?.length === 0 ? (
        <div className="flex flex-col w-full h-screen justify-center items-center">
          <div className="flex flex-col items-center justify-center bg-white rounded-full p-[30px] sm:p-[50px] shadow-[0px_0px_10px_#b1b1b100]">
            <BrushCleaning
              className="w-[30px] sm:w-auto"
              size={30}></BrushCleaning>
            <span className="text-foreground  text-[1rem]  font-semibold">
              Cart is empty
            </span>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex w-full flex-col p-2.5 py-20 gap-2.5 ">
            {cartItem?.map((item) => {
              return (
                <CartCard
                  key={item?._id}
                  id={item?._id}
                  productId={item?.product?._id}
                  title={item?.product?.title}
                  src={item?.product?.thumbnail}
                  price={item?.product?.price}
                  quantity={item?.quantity}
                  handleDecrease={handleDecreaseCartQuantity}
                  handleIncrease={handleIncreaseCartQuantity}
                  isIncreasePending={isIncreasePending}
                  isDecreasePending={isDecreasePending}
                  ></CartCard>
              );
            })}
          </div>
          <div className="bg-white shadow-2xl p-3 px-5 fixed bottom-0 left-0  right-0 z-50 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-muted text-[14px]">Total Price</span>
              <span className=" text-secondary-foreground text-[16px] font-semibold tabular-nums">
                {CurrencyFormatter(
                  cartItem?.reduce(
                    (total, item) =>
                      total + item?.quantity * item?.product?.price,
                    0,
                  ),
                )}
              </span>
            </div>

            <Link href={"/checkout/cart"}>
              <Button className="text-foreground">Place Order</Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
