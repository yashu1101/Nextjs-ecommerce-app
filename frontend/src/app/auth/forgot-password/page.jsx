"use client";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function ForgotPassword() {
  return (
    <div className="w-full h-dvh flex justify-center items-center">
      <div className="w-full max-w-100 bg-white p-10">
        <FieldSet className="w-full  text-[12px] sm:text-[14px]">
          <Field>
            <FieldLabel
              className="text-[12px] sm:text-[14px]"
              htmlFor="email">
              Enter your email
            </FieldLabel>
            <Input
              className="text-[12px] sm:text-[14px]"
              id="email"
              type="text"
              placeholder=""
              onChange={(e) => setComment(e.target.value)}
            />
          </Field>
        </FieldSet>
        {/* <Button
          onClick={handleReviewForm}
          className={` ${isPending ? "bg-orange-500 text-white" : "bg-primary text-foreground"}  mt-5 w-full`}>
          {isPending ? "Processing.." : `Add Review`}
        </Button> */}
      </div>
    </div>
  );
}
