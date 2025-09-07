"use client";

import { ModeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

const EmailNotification = () => {
  const router = useRouter();

  return (
    <>
      <div className="sticky top-6 right-7 m-6 flex justify-end">
        <ModeToggle />
      </div>
      <div className="h-screen my-[-100] text-center flex justify-center items-center ">
        <Card className="w-full max-w-sm">
          <CardTitle>Email sent</CardTitle>
          <CardDescription>
            We sent a verification code to your email. Follow the instructions
            to reset your account password
          </CardDescription>
          <CardFooter className="flex-col gap-2">
            <Button
              type="submit"
              onClick={() => router.push("/forgot-password/auth/verification")}
              className="w-full"
            >
              Ok
            </Button>
            <p className="text-[13px]">
              Did not receive an email?{" "}
              <Link
                href="/forgot-password"
                onClick={() => router.push("/forgot-password")}
                className="text-emerald-400 text-[14px] hover:underline"
              >
                Resend{" "}
              </Link>{" "}
            </p>
          </CardFooter>
        </Card>
      </div>
    </>
  );
};

export default EmailNotification;
