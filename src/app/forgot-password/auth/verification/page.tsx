"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useRouter } from "next/navigation";

const Verification = () => {
  const router = useRouter();

  return (
    <div>
      <div className="h-screen text-center flex justify-center items-center ">
        <Card className="w-full max-w-sm">
          <CardTitle>Check Your Email</CardTitle>
          <CardDescription>
            Please enter the verification code sent to your email
          </CardDescription>
          <InputOTP maxLength={6}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          <CardFooter className="flex-col gap-2">
            <Button
              type="submit"
              onClick={() =>
                router.push("/forgot-password/auth/reset-password")
              }
              className="w-full"
            >
              Continue
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default Verification;
