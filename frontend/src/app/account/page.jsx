import AccountDeleteButton from "@/components/account/account-delete-button";
import Navbar from "@/components/navbar/navbar";
import { Button } from "@/components/ui/button";

export default function Account() {
  return (
    <div className="w-full flex">
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar></Navbar>
      </div>
      <div className="flex w-full flex-col p-2.5 pt-20 text-[14px]  sm:text-[16px] text-secondary-foreground">
        <span className="text-[16px] sm:text-[18px] font-bold">
          Manage Account
        </span>
        <div className="flex w-full flex-col py-5">
          <div className="flex flex-col w-full max-w-100  bg-primary/10 p-2.5 rounded-[10px]">
            <div className="flex flex-col   ">
              <span className="font-semibold">Delete your account</span>
              <span className="text-muted">
                Delete your account and all associated data
              </span>
            </div>
            <div>
             <AccountDeleteButton/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
