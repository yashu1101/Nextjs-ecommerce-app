import { SidebarHeader, SidebarMenu } from "@/components/ui/sidebar";
import { Handbag } from "lucide-react";

export default function AdminSidebarHeader() {
  return (
    <SidebarHeader>
      <SidebarMenu className=" text-[1.3rem] border-b ">
        <span className="  font-bold p-2.5">Luxerio</span>
      </SidebarMenu>
    </SidebarHeader>
  );
}
