"use client";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useSignup } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { LoadingSpinner } from "@/components/spinner/spinner";
import { toast } from "../ui/toast";
import Image from "next/image";

export function SignupForm({ className, ...props }) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const { mutate: signupMutate, isPending } = useSignup();

  const handleForm = async (e) => {
    e.preventDefault();

    signupMutate(
      {
        username: username,
        email: email,
        password: password,
      },
      {
        onSuccess: () => {
          toast.add({ title: "Account created successfully", type: "success" });
          router.push("/auth/login");
        },
        onError: (error) => {
          console.log(error.message);
          setMessage(error?.response?.data?.message || "Something went wrong");
          setTimeout(() => {
            setMessage("");
          }, 3000);
          toast.add({
            title: error?.response?.data?.message || "Failed to create account",
            type: "error",
          });
        },
      },
    );
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={handleForm}>
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">Create your account</h1>
                <p className="text-sm text-balance text-muted-foreground">
                  Enter your email below to create your account
                </p>
              </div>
              <Field>
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <Input
                  id="name"
                  type="text"
                  placeholder="Your Name"
                  required
                  onChange={(e) => {
                    setUsername(e.target.value);
                  }}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  onChange={(e) => {
                    setEmail(e.target.value);
                  }}
                />
                <FieldDescription></FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  id="password"
                  type="password"
                  required
                  onChange={(e) => {
                    setPassword(e.target.value);
                  }}
                />

                <FieldDescription>
                  Password must be at least 6 characters long
                </FieldDescription>
              </Field>
              <span className="text-red-500">{message}</span>
              <Field>
                <Button type="submit" className="text-foreground">
                  {isPending ? (
                    <LoadingSpinner message={"Processing"} />
                  ) : (
                    " Create Account"
                  )}
                </Button>
              </Field>
              <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                Or continue with
              </FieldSeparator>
              <Field className="flex w-full">
                <Button variant="outline" type="button" className="w-full">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path
                      d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                      fill="currentColor"
                    />
                  </svg>
                  <span className="sr-only">Sign up with Google</span>
                </Button>
              </Field>
              <FieldDescription className="text-center">
                Already have an account? <a href="/auth/login">Login</a>
              </FieldDescription>
            </FieldGroup>
          </form>
          <div className="relative hidden bg-primary md:block">
            <Image
              width={500}
              height={1000}
              src="/form-image.webp"
              alt="Image"
              className="absolute inset-0 h-full w-full object-cover brightness-95"
            />
          </div>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  );
}
