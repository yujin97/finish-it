"use client";

import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function LandingAuthButtons() {
  return (
    <div className="mt-2 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
      <SignUpButton>
        <Button size="lg" className="w-full min-w-[164px] sm:w-auto">
          Get Started
          <ArrowRight className="size-4" />
        </Button>
      </SignUpButton>
      <SignInButton>
        <Button
          variant="outline"
          size="lg"
          className="w-full min-w-[164px] bg-card sm:w-auto"
        >
          Sign In
        </Button>
      </SignInButton>
    </div>
  );
}
