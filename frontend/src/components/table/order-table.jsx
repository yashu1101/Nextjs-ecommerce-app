"use client";;
import { MoreHorizontalIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CurrencyFormatter } from "@/lib/currency-formator";

export function AdminOrderTable({ data, handleViewOrder }) {
  // console.log(data)
  return (
    <Table className="sm:text-[14px] text-[12px]">
      <TableHeader>
        <TableRow>
          <TableHead className={"font-semibold"}>Order ID</TableHead>
          <TableHead className={"font-semibold"}>Customer</TableHead>
          <TableHead className={"font-semibold"}>Items</TableHead>
          <TableHead className={"font-semibold"}>Total</TableHead>

          <TableHead className={"font-semibold"}>Status</TableHead>
          <TableHead className="text-right font-semibold">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data?.map((order) => {
          return (
            <TableRow key={order?._id}>
              <TableCell className="font-medium ">{`${order?._id?.slice(0, 3)}...${order?._id?.slice(21)}`}</TableCell>
              <TableCell className="font-medium ">
                <div className="flex flex-col">
                  <span className="capitalize">{order?.user?.username}</span>
                  <span className="text-muted">{order?.user?.email}</span>
                </div>
              </TableCell>
              <TableCell className="font-medium tabular-nums">
                {(() => {
                  const count = order?.items?.length ?? 0;
                  if (count > 5) return "5+ Items";
                  return `${count} ${count === 1 ? "Item" : "Items"}`;
                })()}
              </TableCell>
              <TableCell className="font-medium tabular-nums">
                {CurrencyFormatter(order?.totalPrice)}
              </TableCell>

              <TableCell
                className={`capitalize font-bold ${order?.status === "pending" ? "text-orange-500" : order?.status === "shipped" ? "text-blue-500" : order?.status === "delivered" ? "text-green-500" : order?.status === "cancelled" ? "text-red-500" : ""}`}>
                {order?.status}
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={
                      <Button variant="ghost" size="icon" className="size-8">
                        <MoreHorizontalIcon />
                        <span className="sr-only">Open menu</span>
                      </Button>
                    }
                  />
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => handleViewOrder(order?._id)}
                    >
                      View
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
