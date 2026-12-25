"use client";

import LoadingScreen from "@/components/loader/loading-screen";
import Navbar from "@/components/navbar/navbar";
import { toast } from "@/components/ui/toast";
import { useOrderView } from "@/hooks/useOrder";
import { useCancelOrder } from "@/hooks/useOrderAction";
import { useParams, useRouter } from "next/navigation";

const steps = [
  { key: "pending", label: "Order placed" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Delivered" },
];

const formatDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

const formatPrice = (price) => `₹${Number(price || 0).toLocaleString("en-IN")}`;

export default function TrackOrder() {
  const { orderId } = useParams();
  const router = useRouter();

  //   VIEW ORDER HOOK
  const { data: order } = useOrderView(orderId);

  //   CANCELL ORDER HOOK

  const { mutate: cancelOrderMutate, isPending: isCancelPending } =
    useCancelOrder();

  // HANDLE CANCEL ORDER

  const handleCancel = () => {
    cancelOrderMutate(orderId, {
      onSuccess: () => {
        toast.add({
          type: "success",
          title: "Order canceled successfully",
        });

        router.push("/orders");
      },
      onError: (error) => {
        toast.add({
          type: "error",
          title: error?.response?.data?.message || "Failed to cancel order",
        });
      },
    });
  };

  if (!order) return <LoadingScreen></LoadingScreen>;

  const isCanceled = order.status === "canceled";
  const currentStep = steps.findIndex((s) => s.key === order.status);
  const canCancel = order.status === "pending" || order.status === "shipped";

  // date sirf complete ho chuke step par dikhegi
  const getStepDate = (key) => {
    if (key === "pending") return formatDate(order.createdAt);
    // updatedAt sirf current status ki date hai
    if (key === order.status) return formatDate(order.updatedAt);
    return "";
  };

  return (
    <div>
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar></Navbar>
      </div>
      <main className="min-h-screen bg-white p-4 pt-20 text-gray-900 text-[14px]">
        <div className="mx-auto max-w-xl space-y-5">
          {/* Header */}
          <header className="rounded-xl text-foreground bg-primary p-5">
            <h1 className="text-2xl font-bold">Track order</h1>
            <p className="break-all text-sm">Order ID: {order._id}</p>
            {order.status === "cancelled" ? (
              <p className="mt-3 font-semibold text-red-500">
                Cancelled on: {formatDate(order.updatedAt)}
              </p>
            ) : (
              <p className="mt-3 font-semibold">
                Est. delivery: {formatDate(order.deliveryDate)}
              </p>
            )}
          </header>

          {/* Status */}
          <section className="rounded-xl border p-5">
            {isCanceled ? (
              <div className="rounded-lg bg-red-50 p-4 text-red-700">
                <p className="font-semibold">Order canceled</p>
                <p className="text-sm">
                  Canceled on {formatDate(order.updatedAt)}
                </p>
              </div>
            ) : (
              <ol>
                {steps.map((step, index) => {
                  const done = index <= currentStep;
                  const date = getStepDate(step.key);
                  const isLast = index === steps.length - 1;

                  return (
                    <li key={step.key} className="flex gap-4">
                      {/* circle + line */}
                      <div className="flex flex-col items-center">
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-bold ${
                            done
                              ? "border-primary bg-primary text-white"
                              : "border-gray-300 bg-white text-gray-400"
                          }`}>
                          {done ? "✓" : index + 1}
                        </span>
                        {!isLast && (
                          <span
                            className={`h-10 w-1 ${
                              index < currentStep ? "bg-primary" : "bg-gray-200"
                            }`}
                          />
                        )}
                      </div>

                      <div className="pt-1">
                        <p className={done ? "font-semibold" : "text-gray-400"}>
                          {step.label}
                        </p>
                        {done && date && (
                          <p className="text-sm text-gray-500">{date}</p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </section>

          {/* Items */}
          <section className="rounded-xl border p-5">
            <h2 className="mb-3 font-semibold">Items</h2>
            {order.items?.map((item) => (
              <div key={item._id} className="flex justify-between gap-4 py-2">
                <div>
                  <p className="capitalize">
                    {item.product?.title || "Product"}
                  </p>
                  <p className="text-sm text-gray-500">
                    {item.quantity} × {formatPrice(item.price)}
                  </p>
                </div>
                <p className="font-medium">
                  {formatPrice(item.quantity * item.price)}
                </p>
              </div>
            ))}
            <div className="mt-2 flex justify-between border-t pt-3 font-bold">
              <span>Total ({order.paymentMethod})</span>
              <span>{formatPrice(order.totalPrice)}</span>
            </div>
          </section>

          {/* Address */}
          <section className="rounded-xl border p-5">
            <h2 className="mb-2 font-semibold">Delivery address</h2>
            <p>{order.address?.fullname}</p>
            <p className="text-gray-600">
              {order.address?.addressLine}, {order.address?.city},{" "}
              {order.address?.state} - {order.address?.pincode}
            </p>
            <p className="text-gray-600">Phone: {order.address?.phone}</p>
          </section>

          {canCancel && (
            <button
              type="button"
              disabled={isCancelPending}
              onClick={() => handleCancel(order._id)}
              className={`w-full rounded-xl border-2 ${isCancelPending ? "bg-orange-500 border-orange-500" : "bg-transparent border-red-500"} py-3 font-semibold  text-red-600 hover:bg-red-50 transition duration-200 `}>
              {isCancelPending ? "Canceling..." : "Cancel order"}
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
