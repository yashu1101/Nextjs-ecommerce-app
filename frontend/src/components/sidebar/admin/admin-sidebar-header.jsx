import { SidebarHeader, SidebarMenu } from "@/components/ui/sidebar";
import { Handbag } from "lucide-react";

export default function AdminSidebarHeader() {
  return (
    <SidebarHeader>
      <SidebarMenu className="  border-b ">
        <span className=" sm:text-2xl text-[1.3rem] text-primary font-bold p-2.5">Luxerio</span>
      </SidebarMenu>
    </SidebarHeader>
  );
}
