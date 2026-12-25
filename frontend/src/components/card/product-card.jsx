"use client";
import { Button } from "@/components/ui/button";
import { useAddWishlist, useDeleteWishlist } from "@/hooks/useWishlistAction";
import { Heart } from "lucide-react";
import Image from "next/image";
import { toast } from "../ui/toast";
import { useWishlist } from "@/hooks/useWishlist";
import Link from "next/link";
import { CurrencyFormatter } from "@/lib/currency-formator";

export function ProductCard({ id, title, description,brand, thumbnail, price }) {
  const { data: wishlistItem } = useWishlist();

  // GET WISHLIST ITEM ID
  const wishlistItemId = wishlistItem?.map((item) => item?._id);
  const isWishlistItemAdded = wishlistItemId?.includes(id);

  // ADD TO WISHLIST MUTATE
  const { mutate: AddToWishlistMutate } = useAddWishlist();

  // DELETE FROM WISHLIST MUTATE
  const { mutate: DeleteFromWishlistMutate } = useDeleteWishlist();

  const handleWishlistAction = (productId) => {
    if (isWishlistItemAdded) {
      DeleteFromWishlistMutate(productId, {
        onSuccess: () => {
          toast.add({
            type: "success",
            description: "Item deleted from wishlist.",
          });
        },
      });
    } else {
      AddToWishlistMutate(productId, {
        onSuccess: () => {
          toast.add({
            type: "success",
            description: "Item added in wishlist.",
          });
        },
        onError: (error) => {
          toast.add({
            type: "error",
            description:
              error?.response?.data?.message || "Something went wrong",
          });
        },
      });
    }
  };
  return (
    <div className="relative flex flex-col gap-1.5 text-[14px] bg-white rounded-[10px] border border-zinc-200 overflow-hidden ">
      {/* WISHLIST AND CART BUTTON  */}

      <Heart
        size={17}
        className="absolute top-2 right-2 "
        stroke="none"
        fill={isWishlistItemAdded ? "red" : "gray"}
        onClick={() => handleWishlistAction(id)}></Heart>

      <Image
        src={thumbnail}
        alt={id}
        width={500}
        height={500}
        loading="eager"
        className="w-full h-auto"
      />
      <div className="px-2">
        <span className="uppercase text-zinc-400 font-semibold text-[12px]">{brand}</span>
        <p className="capitalize font-medium  line-clamp-2 sm:text-[14px] text-[12px] text-secondary-foreground ">{title}</p>
        <span className="font-bold text-black tabular-nums ">{CurrencyFormatter(price)}</span>
      </div>
      <div className="p-2">
        <Link href={`/products/${id}`} className="w-full">
          <Button className="w-full rounded-[10px] text-foreground">
            Buy Now
          </Button>
        </Link>
      </div>
    </div>
  );
}
