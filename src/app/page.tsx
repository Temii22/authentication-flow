"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React from "react";
import Link from "next/link";
import { ModeToggle } from "@/components/theme-toggle";
import { useState } from "react";
import useFetch from "@/lib/fetch-wrapper";
import { UserResponse } from "@/lib/validator";
import { useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [data, error] = useFetch<UserResponse>("/api/users");

  const onSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();

    //Simulate login logic
    if (error) {
      setLoginError("Account does not exist, Please sign up.");
      return;
    }
    if (email.length < 3 || password.length < 6) {
      setLoginError("Please enter valid email and password");
      return;
    }

    if (data && "users" in data) {
      const confirm = data.users.find(
        (user: { email: string; password: string }) =>
          user.email === email && user.password !== password
      );
      const confirmed = data.users.find(
        (user: { email: string; password: string }) =>
          user.email === email && user.password === password
      );
      if (confirm) {
        setLoginError("Incorrect password, please enter a valid password");
        return;
      } else if (confirmed) {
        setLoginError("");
        window.location.href = "/dashboard";
      } else {
        setLoginError("Account does not exist, Please sign up.");
        return;
      }
    }

    if (error) {
      setLoginError("Account does not exist, Please sign up.");
      return;
    }

    //Successful login
    setLoginError("");
    localStorage.setItem("token", "mock-auth-token"); // fake auth state
    window.location.href = "/dashboard";
  };

  return (
    <>
      <div className="sticky top-6 right-7 m-6 flex justify-end">
        <ModeToggle />
      </div>
      <div className="h-screen my-[-100] text-center flex justify-center items-center dark:bg-black dark:text-white">
        <Card className="w-full max-w-sm pt-5 pb-5 rounded-2xl">
          <CardTitle>Log in to your account</CardTitle>
          <CardContent>
            <form onSubmit={onSubmitForm}>
              <div className="flex flex-col gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Email"
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setLoginError("");
                    }}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setLoginError("");
                    }}
                    required
                  />
                </div>
                <Link
                  href="/forgot-password"
                  // onClick={() => router.push("/forgot-password")}
                  className="text-[12px] text-emerald-400 text-end"
                >
                  Forgot password?
                </Link>
                <CardFooter className="flex-col gap-2">
                  <Button type="submit" className="w-full cursor-pointer">
                    Log in
                  </Button>
                </CardFooter>
                <p className="text-[13px]">
                  Don&apos;t have an account?{" "}
                  <Link
                    href="sign-up"
                    onClick={() => router.push("/sign-up")}
                    className="text-emerald-400 text-[13px] hover:underline"
                  >
                    Create Account
                  </Link>
                </p>
                {loginError && (
                  <i className="text-red-600 text-center text-xs">
                    {loginError}
                  </i>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default Page;
