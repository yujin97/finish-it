import { SignInButton } from "@clerk/nextjs";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

export function SignInPrompt() {
  return (
    <Card className="mx-auto mt-8 w-full max-w-sm text-center sm:mt-16">
      <CardHeader className="gap-2">
        <h1 className="text-xl font-semibold">Sign in required</h1>
        <CardDescription>Sign in to view this page.</CardDescription>
      </CardHeader>
      <CardFooter className="justify-center">
        <SignInButton>
          <Button type="button">Sign in</Button>
        </SignInButton>
      </CardFooter>
    </Card>
  );
}
