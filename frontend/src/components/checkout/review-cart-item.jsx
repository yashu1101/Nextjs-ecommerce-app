import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ChevronRight } from "lucide-react";
import Image from "next/image";

export function ReviewCartItem({ cartItem }) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant="outline" className={"border-none"}>
            <ChevronRight></ChevronRight>
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Review Items</DialogTitle>
        </DialogHeader>
        <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto  ">
          <div className="flex  flex-col gap-2.5 ">
            {cartItem?.map((item) => {
              return (
                <div key={item?._id} className="flex gap-5 w-full text-[12px] sm:text-[14px] bg-muted/10 rounded-[10px] p-2.5">
                  <Image
                    src={item?.product?.thumbnail}
                    width={500}
                    height={500}
                    alt={item?.product?._id}
                    className="w-12.5 h-12.5"
                  />
                  <div className="flex flex-col">
                    <span>{item?.product?.title}</span>
                    <span className="flex items-center gap-1.5">
                      <span>Item price:</span>
                      <span className="font-semibold">
                        ₹{item?.product?.price}
                      </span>
                    </span>
                    <span>
                      Qty: <span>{item?.quantity}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
