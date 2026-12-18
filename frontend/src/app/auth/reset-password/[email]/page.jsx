"use client";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useSetPassword } from "@/hooks/usePasswordResetor";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function SetPassword() {
  const params = useParams();
  const email = params?.email ? decodeURIComponent(params.email) : "";
  // console.log(email);

   const router = useRouter();
    const [password, setPassword] = useState("");
  
    const [message, setMessage] = useState("");
  
    // SEND OTP HOOK
  
    const { mutate: setPasswordMutate, isPending } = useSetPassword();
  
    const handleSetPassword = () => {
      setMessage("");
      setPasswordMutate(
        {email, password},
        {
          onSuccess: () => {
            router.push(`/auth/login`);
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
          Reset Password
        </span>
        <FieldSet className="w-full  text-[12px] sm:text-[14px]">
          <Field>
            <FieldLabel className="text-[12px] sm:text-[14px]" htmlFor="password">
             Set a new password
            </FieldLabel>
            <Input
              className="text-[12px] sm:text-[14px]"
              id="password"
              type="text"
              placeholder=""
              onChange={(e) => setPassword(e.target.value)}
            />
          </Field>
            <FieldDescription>{message}</FieldDescription>
        </FieldSet>

       
   
          <Button
            onClick={handleSetPassword}
            className={` ${isPending ? "bg-orange-500 text-white" : "bg-primary text-foreground"}   w-full`}>
            {isPending ? "Processing.." : `Set Password`}
          </Button>
      </div>
    </div>
  );
}
