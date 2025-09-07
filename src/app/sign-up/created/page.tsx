"use client";

import { ModeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import React from "react";
import { useRouter } from "next/navigation";

const Created = () => {
  const router = useRouter();

  return (
    <>
      <div className="sticky top-6 right-7 m-6 flex justify-end">
        <ModeToggle />
      </div>
      <div className="h-screen my-[-100] text-center flex justify-center items-center dark:bg-black dark:text-white">
        <Card className="w-full max-w-sm pt-5 pb-5 rounded-2xl">
          <CardHeader>
            <CardTitle>Account has been created successfully</CardTitle>
            <div className="emoji-burst text-3xl text-center mb-6">🎉</div>
            <CardDescription>
              Verify your email address to complete your sign-up. An email
              verification link has been sent to your email.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col justify-center">
              <Button
                type="button"
                className="w-20px flex cursor-pointer mt-1"
                onClick={() => router.push("/")}
              >
                Verify your account and log in.
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default Created;
