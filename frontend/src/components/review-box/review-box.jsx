"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DateFormator } from "@/lib/date-formator";

export function ReviewBox({ reviews }) {
  return (
    <Dialog>
      <DialogTrigger
        render={<Button variant="outline">View all reviews</Button>}
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Customer Reviews</DialogTitle>
        </DialogHeader>
        <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
          {reviews?.map((review) => (
            <div key={review?._id} className="flex flex-col text-[14]  rounded-[10px] p-2.5 bg-primary/10 my-5">
              <span className="font-semibold capitalize">
                {review?.username}
              </span>
              <span>{review?.comment}</span>
              <span className="text-muted text-[12px]">
                {DateFormator(review?.createdAt)}
              </span>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
