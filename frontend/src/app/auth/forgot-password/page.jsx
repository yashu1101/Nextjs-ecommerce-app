"use client";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useOtpSender } from "@/hooks/usePasswordResetor";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ForgotPassword() {

  const router = useRouter()
  const [email, setEmail] = useState("");

  const [message, setMessage] = useState("");

  // console.log(email)
  // SEND OTP HOOK

  const { mutate: sendOtpMutate, isPending } = useOtpSender();

  const handleSendOTP = () => {
    setMessage("");
    sendOtpMutate({email}, {
      onSuccess: () => {
        router.push(`/auth/verify-otp/${email}`);
      },
      onError: (error) => {
        // console.log(error?.response?.data?.message)
        setMessage(error?.response?.data?.message);
      },
    });
  };
  return (
    <div className="w-full h-dvh flex justify-center items-center">
      <div className="w-full max-w-100 bg-white p-10 rounded-2xl">
        <span className="text-center block mb-5 w-full font-semibold">
          Forgot password{" "}
        </span>
        <FieldSet className="w-full  text-[12px] sm:text-[14px]">
          <Field>
            <FieldLabel className="text-[12px] sm:text-[14px]" htmlFor="email">
              Enter your email
            </FieldLabel>
            <Input
              className="text-[12px] sm:text-[14px]"
              id="email"
              type="text"
              placeholder=""
              onChange={(e) => setEmail(e.target.value)}
            />
          </Field>
          <FieldDescription>{message}</FieldDescription>
        </FieldSet>

      
        <Button
          onClick={handleSendOTP}
          className={` ${isPending ? "bg-orange-500 text-white" : "bg-primary text-foreground"}  w-full  text-foreground`}>
          {isPending ? "Processing.." : `Send OTP`}
        </Button>
      </div>
    </div>
  );
}
