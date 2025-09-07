"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ModeToggle } from "@/components/theme-toggle";
import { useForm } from "react-hook-form";
import { SignUpFormData, signupSchema } from "@/lib/validator";
import { zodResolver } from "@hookform/resolvers/zod";

const SignUp = () => {
  const router = useRouter();
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmitForm = (data: SignUpFormData) => {
    setTimeout(() => {
      router.push("/sign-up/created");
      reset();
    });
  };

  return (
    <>
      <div className="sticky top-6 right-7 m-6 flex justify-end">
        <ModeToggle />
      </div>
      <div className="h-screen my-[-100] text-center flex justify-center items-center ">
        <Card className="w-full max-w-sm pt-5 pb-5 rounded-2xl">
          <CardTitle>Create an account</CardTitle>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmitForm)}>
              <div className="flex flex-col gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    type="text"
                    {...register("firstName")}
                    placeholder=""
                    required
                  />
                  {errors.firstName && (
                    <i className="text-red-500 text-sm flex justify-center my-[-5]">
                      *{errors.firstName.message}*
                    </i>
                  )}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lastName">Last Name{"(Surname)"}</Label>
                  <Input
                    id="lastName"
                    type="text"
                    {...register("lastName")}
                    placeholder=""
                    required
                  />
                  {errors.lastName && (
                    <i className="text-red-500 text-sm flex justify-center my-[-5]">
                      *{errors.lastName.message}*
                    </i>
                  )}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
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
                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    {...register("phone")}
                    placeholder=""
                    required
                  />
                  {errors.phone && (
                    <i className="text-red-500 text-sm flex justify-center my-[-5]">
                      *{errors.phone.message}*
                    </i>
                  )}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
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
                <div className="grid gap-2">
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
                <CardFooter className="flex-col gap-2">
                  <Button type="submit" className="w-full">
                    Create an account
                  </Button>
                </CardFooter>
                <p className="text-[14px]">
                  Already have an account?{" "}
                  <Link
                    href="/"
                    onClick={() => router.push("/")}
                    className="text-emerald-400 text-[14px] hover:underline"
                  >
                    Log in
                  </Link>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default SignUp;
