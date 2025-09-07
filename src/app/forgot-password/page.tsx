"use client";

import { ModeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm } from "react-hook-form";
import {
  ForgotPasswordMailData,
  forgotPasswordMailSchema,
} from "@/lib/validator";
import { zodResolver } from "@hookform/resolvers/zod";

const ForgotPassword = () => {
  const router = useRouter();
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordMailData>({
    resolver: zodResolver(forgotPasswordMailSchema),
  });

  const onSubmitForm = (data: ForgotPasswordMailData) => {
    router.push("/forgot-password/auth/email-notification");
    reset();
  };

  return (
    <>
      <div className="sticky top-6 right-7 m-6 flex justify-end">
        <ModeToggle />
      </div>
      <div className="h-screen my-[-100] text-center flex justify-center items-center ">
        <Card className="w-full max-w-sm">
          <CardTitle>Forgot Password</CardTitle>
          <CardDescription>
            Enter the email you used in creating the account, and we will email
            you instructions on how to reset your password.
          </CardDescription>

          <CardContent>
            <form onSubmit={handleSubmit(onSubmitForm)}>
              <div className="flex flex-col gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="email"></Label>
                  <Input
                    id="email"
                    {...register("email")}
                    placeholder="Email"
                    required
                  />
                  {errors.email && (
                    <i className="text-red-500 text-sm flex justify-center my-[-5]">
                      *{errors.email.message}*
                    </i>
                  )}
                </div>

                <CardFooter className="flex-col gap-2">
                  <Button type="submit" className="w-full">
                    Send Email
                  </Button>
                </CardFooter>
              </div>
            </form>
            <p className="text-[13px] mt-3">
              Go back to{" "}
              <Link
                href="/"
                onClick={() => router.push("/")}
                className="text-emerald-400 text-[14px] hover:underline"
              >
                Log in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default ForgotPassword;
