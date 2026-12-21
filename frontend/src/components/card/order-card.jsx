import Image from "next/image";
import { DateFormator } from "@/lib/date-formator";
import { ReviewForm } from "../reviews/review-form";
import { CurrencyFormatter } from "@/lib/currency-formator";
import Link from "next/link";

export default function OrderCard({
  quantity,
  src,
  orderId,
  productId,
  price,

  deliveryDate,
  orderStatus,
  updatedAt,
}) {
  return (
    <Link href={`/orders/${orderId}`} className="relative flex gap-3.5 w-full max-w-100 items-center text-[14px] bg-white border rounded-[10px] p-2.5 py-5">
      <div className="relative">
        <Image
          src={src}
          width={500}
          height={500}
          alt={"product-image"}
          className="max-w-20 h-auto"
        />
        <div className=" absolute bottom-0 left-0 right-0 bg-muted/70  h-5 flex items-center justify-center font-medium text-white">
          {quantity <= 2 ? `${quantity} Item` : `+2 More`}
        </div>
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="">{`${quantity} Item`}</span>
        <span className="font-semibold tabular-nums "> Total Price: {CurrencyFormatter(price)}</span>
        <span
          className={`text-[12px] ${orderStatus === "delivered" ? "text-green-500" : orderStatus === "cancelled" ? "text-red-500" : "text-muted"}`}>
          {orderStatus === "delivered"
            ? `Delivered on ${DateFormator(updatedAt)} `
            : orderStatus === "cancelled"
              ? `Cancelled on ${DateFormator(updatedAt)} `
              : `Delivery by ${DateFormator(deliveryDate)} `}
        </span>

        {orderStatus === "delivered" && <ReviewForm productId={productId} />}
      </div>
      <span
        className={`absolute  top-2 right-2  capitalize text-[12px] font-bold  rounded-full w-fit ${orderStatus === "pending" ? "text-orange-500" : orderStatus === "shipped" ? "text-blue-500" : orderStatus === "delivered" ? "text-green-500" : orderStatus === "cancelled" ? "text-red-500" : ""}  py-1 px-2 `}>
        {" "}
        {`${orderStatus?.charAt(0).toUpperCase() + orderStatus.slice(1)} ${orderStatus === "delivered" ? "✅" : orderStatus === "cancelled" ? "❌" : orderStatus === "shipped" ? "🚚" : orderStatus === "pending" ? "⏳" : ""}`}
      </span>
    </Link>
  );
}
