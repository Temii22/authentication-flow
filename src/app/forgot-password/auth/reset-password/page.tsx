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
// import { Link } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm } from "react-hook-form";
import {
  resetPasswordFormData,
  resetPasswordFormSchema,
} from "@/lib/validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

const ResetPassword = () => {
  const router = useRouter();
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<resetPasswordFormData>({
    resolver: zodResolver(resetPasswordFormSchema),
  });

  const onSubmitForm = (data: resetPasswordFormData) => {
    toast("Password has been reset");
    setTimeout(() => {
      router.push("/");
      reset();
    }, 2000);
  };

  return (
    <>
      <div className="sticky top-6 right-7 m-6 flex justify-end">
        <ModeToggle />
      </div>

      <div className="h-screen my-[-100] text-center flex justify-center items-center ">
        <Card className="w-full max-w-sm">
          <CardTitle>Create New Password</CardTitle>
          <CardDescription>
            Hi there, your password must be different from your previous
            password
          </CardDescription>

          <CardContent>
            <form onSubmit={handleSubmit(onSubmitForm)}>
              <div className="flex flex-col gap-3">
                <div className="grid gap-2">
                  <Label htmlFor="password">New Password</Label>
                  <Input
                    id="password"
                    type="password"
                    {...register("password")}
                    required
                  />
                  {errors.password && (
                    <i className="text-red-500 text-sm flex justify-center my-[-5]">
                      *{errors.password.message}*
                    </i>
                  )}
                </div>
                <div className="grid gap-2 pb-4">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    {...register("confirmPassword")}
                    required
                  />
                  {errors.confirmPassword && (
                    <i className="text-red-500 text-sm flex justify-center my-[-5]">
                      *{errors.confirmPassword.message}*
                    </i>
                  )}
                </div>
              </div>
              <CardFooter className="flex-col gap-2">
                <Button type="submit" className="w-full">
                  Reset Password
                </Button>
                {/* <Link
                  href="/"
                  onClick={() => router.push("/")}
                  className="text-emerald-400 text-[14px] hover:underline"
                >
                  Go back to Log In
                </Link> */}
              </CardFooter>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default ResetPassword;
