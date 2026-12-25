"use client";
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  ActivitySquareIcon,
  LayoutGridCircles,
  Package,
  Plus,
  User,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function AdminSidebarContent() {
  const pathname = usePathname();
  return (
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Me</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                className={
                  pathname === "/admin"
                    ? "bg-[linear-gradient(45deg,var(--primary),transparent)] text-white transition-all duration-300 ease "
                    : "bg-none transition-all duration-300 ease"
                }>
                <Link href={"/admin"} className="flex items-center gap-1.5">
                  <ActivitySquareIcon></ActivitySquareIcon>
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup>
        <SidebarGroupLabel>Products</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                className={
                  pathname === "/admin/products"
                    ? "bg-[linear-gradient(45deg,var(--primary),transparent)] text-white  transition-all duration-300 ease "
                    : "bg-none transition-all duration-300 ease"
                }>
                <Link
                  href={"/admin/products"}
                  className="flex items-center gap-1.5">
                  <Package></Package>
                  <span> All Products</span>
                </Link>
              </SidebarMenuButton>
              <SidebarMenuButton
                className={
                  pathname === "/admin/products/add"
                    ? "bg-[linear-gradient(45deg,var(--primary),transparent)] text-white  transition-all duration-300 ease "
                    : "bg-none transition-all duration-300 ease"
                }>
                <Link
                  href={"/admin/products/add"}
                  className="flex items-center gap-1.5">
                  <Plus></Plus>
                  <span> Add Product</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      <SidebarGroup>
        <SidebarGroupLabel>Categories</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                className={
                  pathname === "/admin/categories"
                    ? "bg-[linear-gradient(45deg,var(--primary),transparent)] text-white  transition-all duration-300 ease "
                    : "bg-none transition-all duration-300 ease"
                }>
                <Link
                  href={"/admin/categories"}
                  className="flex items-center gap-1.5">
                  <LayoutGridCircles></LayoutGridCircles>
                  <span> All Categories</span>
                </Link>
              </SidebarMenuButton>
              <SidebarMenuButton
                className={
                  pathname === "/admin/categories/add"
                    ? "bg-[linear-gradient(45deg,var(--primary),transparent)] text-white  transition-all duration-300 ease "
                    : "bg-none transition-all duration-300 ease"
                }>
                <Link
                  href={"/admin/categories/add"}
                  className="flex items-center gap-1.5">
                  <Plus></Plus>
                  <span> Add Category</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      <SidebarGroup>
        <SidebarGroupLabel>Orders</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                className={
                  pathname === "/admin/orders"
                    ? "bg-[linear-gradient(45deg,var(--primary),transparent)] text-white  transition-all duration-300 ease "
                    : "bg-none transition-all duration-300 ease"
                }>
                <Link
                  href={"/admin/orders"}
                  className="flex items-center gap-1.5">
                  <LayoutGridCircles></LayoutGridCircles>
                  <span> All Orders</span>
                </Link>
              </SidebarMenuButton>
              
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      <SidebarGroup>
        <SidebarGroupLabel>Users</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                className={
                  pathname === "/admin/users"
                    ? "bg-[linear-gradient(45deg,var(--primary),transparent)] text-white  transition-all duration-300 ease "
                    : "bg-none transition-all duration-300 ease"
                }>
                <Link
                  href={"/admin/users"}
                  className="flex items-center gap-1.5">
                  <User></User>
                  <span> All Users</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      <SidebarGroup />
    </SidebarContent>
  );
}
