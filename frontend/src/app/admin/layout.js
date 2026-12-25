import { AdminSidebar } from "@/components/sidebar/admin/admin-sidebar"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import AdminGuard from "./admin-guard"


export default function AdminLayout({ children }) {
    return (
        <AdminGuard>

            <SidebarProvider>
                <AdminSidebar></AdminSidebar>
                <div className="w-full ">
                    <div className="w-full bg-white p-2.5 fixed top-0 z-50 border-b border-neutral-200">
                        <SidebarTrigger className={'text-primary'} />
                    </div>
                    <div className="p-2.5 pt-20">
                        {children}
                    </div>
                </div>
            </SidebarProvider>
        </AdminGuard>
    )
}