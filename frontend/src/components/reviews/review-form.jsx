"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Pencil } from "lucide-react";
import { Field, FieldDescription, FieldLabel, FieldSet } from "../ui/field";
import { Input } from "../ui/input";
import { useState } from "react";
import {
  useAddAddress,
  useGetAddress,
  useUpdateAddress,
} from "@/hooks/useAddress";
import { useReviewAdd } from "@/hooks/useReviewAdd";
import { toast } from "../ui/toast";
import { useSingleProduct } from "@/hooks/useProduct";
import { useUser } from "@/hooks/useUser";

export function ReviewForm({ productId }) {
  // GET FORM DATA
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(1);

  //   GET CURRENT USER

  const { data: user, isUserPending } = useUser();

//   console.log(user);

  //   GET REVIEW

  const { data: product } = useSingleProduct(productId);

//   console.log(product);

  const isReviewd = product?.reviews?.some((review) => {
   return review.user === user?._id;
  });

  console.log(isReviewd)
  // ADD REVIEW HOOK

  const { mutate: addReviewMutate, isPending } = useReviewAdd();

  // HANDLE REVIEW FORM

  const handleReviewForm = () => {
    addReviewMutate(
      { productId, comment, rating },
      {
        onSuccess: () => {
          console.log("Review added.");
          toast.add({
            title: "Review added successfully",
            type: "success",
          });
        },
        onError: (error) => {
          console.log(error);
          toast.add({
            title: "Error adding review",
            type: "error",
          });
        },
      },
    );
  };

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button disabled={isReviewd} variant="outline" className={"text-[12px] "}>
          {isReviewd ? "Already Reviewed" : "Add Review"}
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Review</DialogTitle>
        </DialogHeader>
        <div className="-mx-4 no-scrollbar  overflow-y-auto p-5   ">
          <div className="w-full max-w-100  ">
            <FieldSet className="w-full  text-[12px] sm:text-[14px]">
              <FieldSet className="w-full text-[12px] sm:text-[14px]">
                <Field>
                  <FieldLabel
                    className="text-[12px] sm:text-[14px]"
                    htmlFor="comment">
                    Comment
                  </FieldLabel>
                  <Input
                    className="text-[12px] sm:text-[14px]"
                    id="comment"
                    type="text"
                    placeholder="Write your review here..."
                    onChange={(e) => setComment(e.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel
                    className="text-[12px] sm:text-[14px]"
                    htmlFor="rating">
                    Rating
                  </FieldLabel>
                  <Input
                    className="text-[12px] sm:text-[14px]"
                    id="rating"
                    type="number"
                    min="1"
                    max="5"
                    placeholder="Rate your experience (1-5)"
                    onChange={(e) => setRating(Number(e.target.value))}
                  />
                </Field>
              </FieldSet>
            </FieldSet>
          </div>
          <Button
            onClick={handleReviewForm}
            className={` ${isPending ? "bg-orange-500 text-white" : "bg-primary text-foreground"}  mt-5 w-full`}>
            {isPending ? "Processing.." : `Add Review`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
