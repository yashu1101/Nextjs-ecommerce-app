'use client";';;
import { Sidebar, SidebarSeparator } from "@/components/ui/sidebar";
import AdminSidebarHeader from "./admin-sidebar-header";
import AdminSidebarFooter from "./admin-sidebar-footer";
import AdminSidebarContent from "./admin-sidebar-content";

export function AdminSidebar() {
  return (
    <Sidebar>
      <AdminSidebarHeader></AdminSidebarHeader>
     
      <AdminSidebarContent></AdminSidebarContent>
      <AdminSidebarFooter></AdminSidebarFooter>
    </Sidebar>
  );
}
