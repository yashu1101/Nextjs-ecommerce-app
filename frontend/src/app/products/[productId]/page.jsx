"use client";

import LoadingScreen from "@/components/loader/loading-screen";
import Navbar from "@/components/navbar/navbar";
import { ReviewBox } from "@/components/review-box/review-box";
import { LoadingSpinner } from "@/components/spinner/spinner";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useCart } from "@/hooks/useCart";
import { useAddCart, useDeleteCart } from "@/hooks/useCartAction";
import { useSingleProduct } from "@/hooks/useProduct";
import { useWishlist } from "@/hooks/useWishlist";
import { useAddWishlist, useDeleteWishlist } from "@/hooks/useWishlistAction";
import { CurrencyFormatter } from "@/lib/currency-formator";
import { DateFormator } from "@/lib/date-formator";
import { CheckCircle, Heart, ShoppingCart, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function ViewProduct() {
  const params = useParams();
  const productId = params?.productId;

  // FETCH SINGLE PRODUCT HOOK

  const { data: product, isPending } = useSingleProduct(productId);

  // FETCH WISHLIST ITEM HOOK

  const { data: wishlistItem } = useWishlist();

  // ADD TO WISHLIST HOOK
  const { mutate: AddToWishlistMutate } = useAddWishlist();

  // DELETE FROM WISHLIST HOOK
  const { mutate: DeleteFromWishlistMutate } = useDeleteWishlist();

  // FETCH CART HOOK
  const { data: cartItem } = useCart();

  // ADD TO CART HOOK
  const { mutate: AddToCartMutate, isPending: isAddToCartPending } =
    useAddCart();

  // GET CART ITEM ID
  const cartItemId = cartItem?.map((item) => item?.product?._id);
  const isCartItemAdded = cartItemId?.includes(product?._id);

  const handleCartAction = () => {
    AddToCartMutate(product?._id, {
      onSuccess: () => {
        toast.add({
          type: "success",

          title: "Item added in cart.",
        });
      },
      onError: () => {
        toast.add({
          type: "error",
          title: "Item already added.",
        });
      },
    });
  };

  // GET WISHLIST ITEM ID
  const wishlistItemId = wishlistItem?.map((item) => item?._id);
  const isWishlistItemAdded = wishlistItemId?.includes(productId);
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
    <div>
      <div className="fixed w-full top-0 left-0 right-0 z-50">
        <Navbar />
      </div>
      {isPending ? (
        <LoadingScreen></LoadingScreen>
      ) : (
        <div className="flex flex-wrap gap-5 p-5 py-20 bg-white text-secondary-foreground">
          <div className="relative flex flex-col max-w-100 w-full h-auto gap-2.5">
            <Image
              src={product?.thumbnail}
              width={500}
              height={500}
              alt={product?._id || "product image"}
              className="w-full h-auto"
            />
            <div className="flex flex-col w-full gap-2 ">
              <Button
                disabled={isCartItemAdded}
                onClick={handleCartAction}
                className={`flex-1 p-2.5 font-semibold ${isAddToCartPending ? "bg-amber-500 text-white" : isCartItemAdded ? "bg-green-500 text-white hover:bg-green-500 hover:text-white" : "bg-transparent text-primary hover:bg-primary hover:text-foreground border-primary "}  border-2  rounded-[10px]`}>
                {isAddToCartPending ? (
                  <>
                    {" "}
                    Processing.. <LoadingSpinner />{" "}
                  </>
                ) : isCartItemAdded ? (
                  <>
                    Item added in cart <CheckCircle></CheckCircle>
                  </>
                ) : (
                  <>
                    Add To Cart <ShoppingCart></ShoppingCart>{" "}
                  </>
                )}
              </Button>
              <Link className="flex w-full" href={`/checkout/${productId}`}>
                <Button className="flex-1 p-2.5 py-5 font-semibold text-foreground rounded-[10px]">
                  Buy Now
                </Button>
              </Link>
            </div>
            <Heart
              onClick={() => handleWishlistAction(productId)}
              fill={isWishlistItemAdded ? "red" : "gray"}
              stroke="transparent"
              className="absolute top-2 right-2"
            />
          </div>
          <div className="flex flex-col text-[14px] gap-2.5 w-full max-w-200  ">
            <span className="capitalize text-[18px] sm:text-[20] font-semibold">
              {product?.title}
            </span>
            <p className="text-muted">{product?.description}</p>
            <span className="flex items-center bg-primary rounded-[10px] w-fit p-3 py-1 gap-1 font-semibold">
              {" "}
              <Star fill="white" stroke="white" size={14}></Star>{" "}
              {product?.rating}
            </span>
            <span className="font-semibold text-2xl tabular-nums">
              {CurrencyFormatter(product?.price)}
            </span>

            {product?.specifications?.length > 0 && (
              <div className="flex flex-col border-t border-zinc-200 py-5">
                <span className="font-semibold mb-5 ">Specification</span>
                <div className="flex flex-col gap-2 text-[14px] capitalize">
                  {product?.specifications?.map((spec) => {
                    return (
                      <div
                        className="flex flex-col border-b  py-2"
                        key={spec?._id}>
                        <span className="text-muted font-medium text-[12px]">
                          {spec?.key}
                        </span>
                        <span >{spec?.value}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            {product?.reviews?.length > 0 && (
              <div className="flex flex-col border-t border-zinc-200 py-5">
                <span className="font-semibold mb-5">Customer Reviews</span>

                <div className="flex flex-col gap-2.5">
                  {product?.reviews?.slice(0, 5).map((review) => {
                    return (
                      <div
                        key={review?._id}
                        className="flex flex-col text-[14]  rounded-[10px] p-2.5 bg-primary/10">
                        <span className="font-semibold capitalize">
                          {review?.username}
                        </span>
                        <span>{review?.comment}</span>
                        <span className="text-muted text-[12px]">
                          {DateFormator(review?.createdAt)}
                        </span>
                      </div>
                    );
                  })}
                  <ReviewBox reviews={product?.reviews}></ReviewBox>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
