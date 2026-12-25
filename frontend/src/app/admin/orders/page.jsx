"use client";;
import { AdminOrderTable } from "@/components/table/order-table";
import { useOrderAll } from "@/hooks/useOrder";
import { useRouter } from "next/navigation";

export default function AdminProducts() {
  const router = useRouter();

  // GET ALL ORDERS
  const { data, isPending } = useOrderAll({
    search: "",
  });

  //  HANDLE VIEW ORDER NAVIGATION

  const handleViewOrder = (orderId) => {
    router.push(`/admin/orders/${orderId}`);
  };

 
  return (
    <div className="p-2.5 bg-white">
      <span className="block font-bold text-[1.3rem] sm:text-2xl mb-5 text-secondary-foreground">
        Orders
      </span>
      <AdminOrderTable
        data={data}
        handleViewOrder={handleViewOrder}></AdminOrderTable>
    </div>
  );
}
