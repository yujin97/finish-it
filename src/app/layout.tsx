import { type Metadata } from "next";
import Link from "next/link";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { Geist, Geist_Mono } from "next/font/google";
import { Check, LayoutGrid } from "lucide-react";
import { Toaster } from "sonner";

import { Button } from "@/components/ui/button";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Finish it",
  description: "A calm, focused space to organize your work and finish things.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased min-h-screen flex flex-col`}
        >
          <header className="sticky top-0 z-40 h-15 border-b border-border/70 bg-background/80 backdrop-blur-md">
            <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-5">
                <Link
                  href="/"
                  className="group flex items-center gap-2.5 text-base font-semibold tracking-tight text-foreground transition-opacity hover:opacity-85"
                >
                  <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs transition-transform group-hover:scale-105">
                    <Check className="size-4 stroke-[2.5]" />
                  </span>
                  <span>Finish it</span>
                </Link>

                <SignedIn>
                  <nav className="hidden items-center gap-1 sm:flex">
                    <Link
                      href="/workspaces"
                      className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                      <LayoutGrid className="size-3.5" />
                      Workspaces
                    </Link>
                  </nav>
                </SignedIn>
              </div>

              <div className="flex items-center gap-2.5">
                <SignedOut>
                  <SignInButton>
                    <Button variant="ghost" size="sm">
                      Sign In
                    </Button>
                  </SignInButton>
                  <SignUpButton>
                    <Button size="sm">Get Started</Button>
                  </SignUpButton>
                </SignedOut>
                <SignedIn>
                  <UserButton />
                </SignedIn>
              </div>
            </div>
          </header>

          <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            {children}
          </main>

          <Toaster position="bottom-right" richColors />
        </body>
      </html>
    </ClerkProvider>
  );
}
