"use client";
import { MoreHorizontalIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";
import { CurrencyFormatter } from "@/lib/currency-formator";

export function AdminProductTable({
  data,
  handleDeleteProduct,
  handleUpdateProduct,
}) {
  // console.log(data)
  return (
    <Table className="text-secondary-foreground">
      <TableHeader>
        <TableRow className={''}>
          <TableHead className={"font-semibold"}>Product</TableHead>
          <TableHead className={"font-semibold"}>Category</TableHead>
          <TableHead className={"font-semibold"}>Price</TableHead>
          <TableHead className={"font-semibold"}>Stock</TableHead>
          <TableHead className="text-right font-semibold">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data?.products?.map((product) => {
          return (
            <TableRow key={product?._id}>
              <TableCell className="font-medium capitalize">
                <div className="flex items-center gap-1.5">
                  <Image
                    width={500}
                    height={500}
                    src={product?.thumbnail}
                    alt="img"
                    className="w-7.5 h-7.5 rounded-[10px]"
                  />

                  <span className="truncate">{product?.title}</span>
                </div>
              </TableCell>
              <TableCell className="font-medium capitalize">
                {product?.category}
              </TableCell>
              <TableCell className="font-medium tabular-nums">{CurrencyFormatter(product?.price)}</TableCell>
              <TableCell>{product?.stock}</TableCell>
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
                      onClick={() => handleUpdateProduct(product?._id)}>
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => handleDeleteProduct(product?._id)}
                      variant="destructive">
                      Delete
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
