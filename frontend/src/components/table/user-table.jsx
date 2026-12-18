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

export function AdminUsersTable({
  data,
  handleDeleteUser,
  handleUpdateUserRole,
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className={"font-semibold"}>Name</TableHead>
          <TableHead className={"font-semibold"}>Email</TableHead>
          <TableHead className={"font-semibold"}>Role</TableHead>
          <TableHead className="text-right font-semibold">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data?.map((user) => {
          return (
            <TableRow key={user?._id}>
              <TableCell className="font-medium">{user?.username}</TableCell>
              <TableCell className="font-medium">{user?.email}</TableCell>
              <TableCell
                className={`font-medium capitalize ${user?.role === "admin" && "text-green-500"}  `}>
                {user?.role}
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
                      onClick={() => {
                        handleUpdateUserRole(user?._id);
                      }}>
                      {user?.role === "admin" ? "Remove Admin" : "Make Admin"}
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />
                    {user?.role === "user" && (
                      <DropdownMenuItem
                        onClick={() => handleDeleteUser(user?._id)}
                        variant="destructive">
                        Delete
                      </DropdownMenuItem>
                    )}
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
