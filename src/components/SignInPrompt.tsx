import { SignInButton } from "@clerk/nextjs";
import { Lock } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SignInPrompt() {
  return (
    <div className="flex flex-1 items-center justify-center py-12">
      <Card className="w-full max-w-sm border-border/80 text-center shadow-sm">
        <CardHeader className="items-center gap-3 pb-2">
          <div className="flex size-11 items-center justify-center rounded-xl border border-border/70 bg-muted/70 text-foreground">
            <Lock className="size-5" />
          </div>
          <div className="space-y-1">
            <CardTitle className="text-lg">Sign in required</CardTitle>
            <CardDescription>
              Sign in to access your workspaces and manage your tasks.
            </CardDescription>
          </div>
        </CardHeader>
        <CardFooter className="justify-center pt-2">
          <SignInButton>
            <Button type="button" className="w-full">
              Sign in to continue
            </Button>
          </SignInButton>
        </CardFooter>
      </Card>
    </div>
  );
}
