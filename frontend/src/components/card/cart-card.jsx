import Image from "next/image";
import { Button } from "../ui/button";
import { X } from "lucide-react";
import { useDeleteCart } from "@/hooks/useCartAction";
import { toast } from "../ui/toast";
import { CurrencyFormatter } from "@/lib/currency-formator";

export default function CartCard({
  title,
  src,
  id,
  productId,
  price,
  quantity,
  handleDecrease,
  handleIncrease,
  isIncreasePending,
  isDecreasePending,
}) {
  // DELETE CART ITEM HOOK

  const { mutate: DeleteItemFromCartMutate } = useDeleteCart();

  // HANDLE DELETE FROM CART

  const handleDeleteFromCart = (productId) => {
    DeleteItemFromCartMutate(productId, {
      onSuccess: () => {
        toast.add({
          type: "success",
          title: "Item deleted from cart",
        });
      },
    });
  };
  return (
    <div className="relative flex gap-3.5 w-full max-w-100 items-center text-[14px] bg-white border text-secondary-foreground rounded-[10px] p-2.5">
      <Image
        src={src}
        width={500}
        height={500}
        alt={productId || "product-image"}
        className="max-w-25 h-auto"
      />
      <div className="flex flex-col gap-0.5">
        <span className="px-1.5 capitalize">{title}</span>
        <span className="font-semibold px-1.5 tabular-nums">{CurrencyFormatter(price)}</span>
        <div className=" flex items-center gap-1.5 ">
          <Button
            className="flex items-center text-foreground p-2.5 py-0 h-5.5"
            onClick={() => handleDecrease(productId)}
            disabled={quantity <= 1 || isDecreasePending}>
            -
          </Button>
          <span>Q : {quantity}</span>
          <Button
            className="flex items-center text-foreground p-2.5 py-0 h-5.5"
            onClick={() => handleIncrease(productId)}
            disabled={quantity >= 10 || isIncreasePending}>
            +
          </Button>
        </div>
      </div>
      <X
        size={17}
        onClick={() => {
          handleDeleteFromCart(productId);
        }}
        className="absolute right-2 top-2 text-muted"></X>
    </div>
  );
}
