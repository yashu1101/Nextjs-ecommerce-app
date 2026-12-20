"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Package,
  MapPin,
  CreditCard,
  User,
  Calendar,
} from "lucide-react";
import { useOrderView } from "@/hooks/useOrder";
import { useUpdateOrderStatus } from "@/hooks/useOrderAction";
import { toast } from "@/components/ui/toast";
import LoadingScreen from "@/components/loader/loading-screen";

const STATUS_OPTIONS = ["shipped", "delivered", "cancelled"];

const STATUS_BADGE = {
  pending: "bg-amber-100 text-amber-800 border-amber-300",
  shipped: "bg-sky-100 text-sky-800 border-sky-300",
  delivered: "bg-emerald-100 text-emerald-800 border-emerald-300",
  cancelled: "bg-rose-100 text-rose-800 border-rose-300",
};

const STATUS_OPTION_STYLE = {
  shipped: {
    active: "border-sky-500 bg-sky-50 text-sky-900 font-semibold",
    dot: "bg-sky-500",
  },
  delivered: {
    active: "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold",
    dot: "bg-emerald-500",
  },
  cancelled: {
    active: "border-rose-500 bg-rose-50 text-rose-900 font-semibold",
    dot: "bg-rose-500",
  },
};

const formatINR = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount ?? 0));

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

export default function AdminViewOrders() {
  const { orderId } = useParams();
  const router = useRouter();

  //   VIEW ORDER DETAILS HHOK
  const { data: order, isPending } = useOrderView(orderId);
 

  const { mutate: updateOrderStatusMutate, isPending: isUpdatingStatus } =
    useUpdateOrderStatus();

  const [selectedStatus, setSelectedStatus] = useState("shipped");

  useEffect(() => {
    if (order?.status && order.status !== "pending") {
      setSelectedStatus(order.status);
    }
  }, [order?.status]);

  const handleUpdateOrderStatus = () => {
    updateOrderStatusMutate(
      { orderId, orderStatus: selectedStatus },
      {
        onSuccess: () => {
          toast.add({
            title: "Order status updated successfully.",
            type: "success",
          });
        },
        onError: () => {
          toast.add({
            title: "Failed to update order status.",
            type: "error",
          });
        },
      },
    );
  };

  if (isPending) {
    return <LoadingScreen></LoadingScreen>;
  }

  if (!order) {
    return (
      <div className="p-6 text-slate-500 bg-slate-50 min-h-screen">
        Order not found.
      </div>
    );
  }

  const addr = order?.address || {};
  const badgeStyle =
    STATUS_BADGE[order?.status] ||
    "bg-slate-100 text-slate-700 border-slate-300";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-4 sm:p-6">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <button
              type="button"
              onClick={() => router.back()}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 mb-1 cursor-pointer">
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </button>
            <h1 className="text-xl font-bold text-slate-900">
              Order{" "}
              <span className="font-mono text-slate-500">#{order?._id}</span>
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${badgeStyle}`}>
              {order?.status}
            </span>
            <span className="rounded-xl bg-[#c8e300] px-3 py-1 text-base font-bold tabular-nums text-slate-950">
              {formatINR(order?.totalPrice)}
            </span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Items + Customer + Address */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <Package className="h-4 w-4 text-slate-700" />
                Items ({order?.items?.length ?? 0})
              </div>

              <div className="divide-y divide-slate-100">
                {order?.items?.map((item, i) => {
                  const p = item?.product || item;
                  const qty = item?.quantity ?? 1;
                  const price = item?.price ?? p?.price ?? 0;
                  return (
                    <div
                      key={item?._id || i}
                      className="flex items-center justify-between py-3">
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {p?.title || p?.name || `Item ${i + 1}`}
                        </p>
                        <p className="text-xs text-slate-500 tabular-nums">
                          Qty: {qty} × {formatINR(price)}
                        </p>
                      </div>
                      <p className="text-sm font-semibold tabular-nums text-slate-900">
                        {formatINR(qty * price)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-xs uppercase text-slate-500 font-semibold">
                  <User className="h-4 w-4 text-slate-700" />
                  Customer
                </div>
                <p className="font-medium capitalize text-slate-900">
                  {order?.user?.username || "—"}
                </p>
                <p className="text-xs text-slate-500">
                  {order?.user?.email || "—"}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-xs uppercase text-slate-500 font-semibold">
                  <MapPin className="h-4 w-4 text-slate-700" />
                  Deliver To
                </div>
                <p className="font-medium text-slate-900">
                  {addr?.fullname || "—"}
                </p>
                <p className="text-xs text-slate-500 tabular-nums">
                  {addr?.phone || "—"}
                </p>
                <p className="text-xs text-slate-500">
                  {[addr?.addressLine, addr?.city, addr?.state, addr?.pincode]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Status Update + Payment + Dates */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
              <h2 className="font-semibold text-slate-900">Update Status</h2>

              <div className="space-y-2">
                {STATUS_OPTIONS.map((status) => {
                  const isActive = selectedStatus === status;
                  const optStyle = STATUS_OPTION_STYLE[status];
                  return (
                    <label
                      key={status}
                      className={`flex items-center justify-between rounded-xl border p-3 cursor-pointer capitalize text-sm transition ${
                        isActive
                          ? optStyle?.active
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                      }`}>
                      <span className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="status"
                          value={status}
                          checked={isActive}
                          onChange={() => setSelectedStatus(status)}
                          className="accent-slate-900"
                        />
                        {status}
                      </span>
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${optStyle?.dot}`}
                      />
                    </label>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleUpdateOrderStatus}
                className={`w-full rounded-xl ${isUpdatingStatus ? 'bg-orange-500' : 'bg-primary' }  py-2.5 text-sm font-bold text-slate-950 hover:brightness-95 transition cursor-pointer`}>
                {isUpdatingStatus ? "Updating..." : "Update Status"}
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2 text-sm shadow-xs">
              <div className="flex items-center gap-2 text-xs uppercase text-slate-500 font-semibold mb-1">
                <CreditCard className="h-4 w-4 text-slate-700" />
                Payment
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Method</span>
                <span className="font-medium text-slate-900">
                  {order?.paymentMethod || "—"}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2 text-sm shadow-xs">
              <div className="flex items-center gap-2 text-xs uppercase text-slate-500 font-semibold mb-1">
                <Calendar className="h-4 w-4 text-slate-700" />
                Dates
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Created</span>
                <span className="tabular-nums text-slate-900">
                  {formatDate(order?.createdAt)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Delivery</span>
                <span className="tabular-nums text-slate-900">
                  {formatDate(order?.deliveryDate)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
