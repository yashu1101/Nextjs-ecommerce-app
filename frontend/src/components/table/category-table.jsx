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

export function AdminCategoryTable({
  data,
  handleDeleteCategory,
  handleUpdateCategory,
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className={"font-semibold"}>Category</TableHead>

          <TableHead className="text-right font-semibold">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data?.map((category) => {
          const isValidSrc =
            typeof category?.thumbnail === "string" &&
            (category.thumbnail.startsWith("http://") ||
              category.thumbnail.startsWith("https://") ||
              category.thumbnail.startsWith("/"));
          return (
            <TableRow key={category?._id}>
              <TableCell className="font-medium">
                <div className="flex items-center gap-1.5">
                 {
                 isValidSrc && (
                    <Image
                      width={500}
                      height={500}
                      src={category?.thumbnail}
                      alt="img"
                      className="w-7.5 h-7.5 rounded-[10px]"
                    />
                  ) 
                  
                }
                  

                  <span>{category?.title}</span>
                </div>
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
                      onClick={() => handleUpdateCategory(category?._id)}>
                      Edit
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => handleDeleteCategory(category?._id)}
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
