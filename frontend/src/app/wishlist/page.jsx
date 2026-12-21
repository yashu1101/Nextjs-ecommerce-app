"use client";

import { ProductCard } from "@/components/card/product-card";
import LoadingScreen from "@/components/loader/loading-screen";
import Navbar from "@/components/navbar/navbar";
import { useUser } from "@/hooks/useUser";
import { useWishlist } from "@/hooks/useWishlist";
import { BrushCleaning } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Wishlist() {
  const router = useRouter();
  // GET CURRENT USER

  const { data: user, isPending } = useUser();
  // FETCH WISHLIST ITEM
  const { data: wishlistItem, isWishlistItemPending } = useWishlist();

  // REDIRECT TO LOGIN PAGE IF CURRENT USER NOT EXIST

  useEffect(() => {
    if (!user && !isPending) {
      router.replace("/auth/login");
    }
  }, [user, isPending, router]);

  // LOADING SCREEN

  if (isPending || !user) {
    return <LoadingScreen></LoadingScreen>;
  }

  console.log(wishlistItem);

  return (
    <div>
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar></Navbar>
      </div>
      {isWishlistItemPending ? (
        <LoadingScreen></LoadingScreen>
      ) : !wishlistItem || wishlistItem?.length === 0 ? (
        <div className="flex flex-col w-full h-screen justify-center items-center">
          <div className="flex flex-col items-center justify-center bg-white rounded-full p-[30px] sm:p-[50px] shadow-[0px_0px_10px_#b1b1b100]">
            <BrushCleaning className=" " size={30}></BrushCleaning>
            <span className="text-foreground  text-[1rem]  font-semibold">
              Wishlist is empty
            </span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2 sm:gap-3 p-2 pt-20">
          {wishlistItem?.map((item) => {
            return (
              <ProductCard
                key={item._id}
                id={item._id}
                title={item.title}
                thumbnail={item?.thumbnail}
                brand={item?.brand}
                description={
                  item?.description?.length > 40
                    ? `${item.description.slice(0, 40)}...`
                    : item?.description || ""
                }
                price={item?.price}></ProductCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
