"use client";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useOtpVerifier } from "@/hooks/usePasswordResetor";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function VerifyOTP() {
  // GET EMAIL FROM URL PARAMS
  const params = useParams();
  const email = params?.email ? decodeURIComponent(params.email) : "";
  // console.log(email);


  const router = useRouter();
  const [otp, setOtp] = useState("");

  const [message, setMessage] = useState("");

  // SEND OTP HOOK

  const { mutate: verifyOtpMutate, isPending } = useOtpVerifier();

  const handleVerifyOTP = () => {
    setMessage("");
    verifyOtpMutate(
      {email, otp},
      {
        onSuccess: () => {
          router.push(`/auth/reset-password/${email}`);
        },
        onError: (error) => {
          // console.log(error?.response?.data?.message)
          setMessage(error?.response?.data?.message);
        },
      },
    );
  };
  return (
    <div className="w-full h-dvh flex justify-center items-center">
      <div className="w-full max-w-100 bg-white p-10 rounded-2xl">
        <span className="text-center block mb-5 w-full font-semibold">
          Verification
        </span>
        <FieldSet className="w-full  text-[12px] sm:text-[14px]">
          <Field>
            <FieldLabel className="text-[12px] sm:text-[14px]" htmlFor="otp">
              {`  Enter OTP sent on ${email}`}
            </FieldLabel>
            <Input
              className="text-[12px] sm:text-[14px]"
              id="otp"
              type="text"
              placeholder=""
              onChange={(e) => setOtp(e.target.value)}
            />
          </Field>
          <FieldDescription>{message}</FieldDescription>
        </FieldSet>

        <Button
          onClick={handleVerifyOTP}
          className={` ${isPending ? "bg-orange-500 text-white" : "bg-primary text-foreground"}   w-full`}>
          {isPending ? "Processing.." : `Verify`}
        </Button>
        <span className="text-[12px] underline">Resend ?</span>
      </div>
    </div>
  );
}
