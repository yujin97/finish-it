import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  Columns3,
  FolderKanban,
  Sparkles,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default async function Home() {
  const { isAuthenticated } = await auth();

  if (isAuthenticated) {
    redirect("/workspaces");
  }

  return (
    <div className="relative flex flex-1 flex-col items-center justify-center py-8 sm:py-14">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-8 -z-10 mx-auto h-72 max-w-3xl rounded-full bg-gradient-to-b from-primary/[0.06] via-primary/[0.02] to-transparent blur-3xl"
      />

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-12 text-center">
        <div className="flex flex-col items-center gap-5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card px-3.5 py-1 text-xs font-medium text-muted-foreground shadow-2xs">
            <Sparkles className="size-3.5 text-foreground" />
            Calm, focused task management
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Organize less.
            <br />
            <span className="text-muted-foreground">Finish it.</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            A clean, distraction-free space to structure your workspaces, move
            tasks across clear stages, and actually ship what matters.
          </p>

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
        </div>

        <div className="w-full overflow-hidden rounded-2xl border border-border/80 bg-card p-4 text-left shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between border-b border-border/70 pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-border" />
                <span className="size-2.5 rounded-full bg-border" />
                <span className="size-2.5 rounded-full bg-border" />
              </div>
              <span className="text-xs font-medium text-muted-foreground">
                Product Launch · Workspace
              </span>
            </div>
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              2 of 5 finished
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <PreviewColumn
              label="Todo"
              count={2}
              icon={<Circle className="size-3.5 text-slate-400" />}
              items={[
                {
                  title: "Write release notes",
                  desc: "Highlight keyboard shortcuts and drag-and-drop updates.",
                },
                {
                  title: "Review onboarding copy",
                  desc: "Keep first-run instructions short and actionable.",
                },
              ]}
            />
            <PreviewColumn
              label="Doing"
              count={1}
              icon={<Clock className="size-3.5 text-amber-500" />}
              items={[
                {
                  title: "Polish workspace board",
                  desc: "Refine column density, card typography, and drop targets.",
                  active: true,
                },
              ]}
            />
            <PreviewColumn
              label="Finished"
              count={2}
              icon={<CheckCircle2 className="size-3.5 text-emerald-600" />}
              items={[
                {
                  title: "Set up workspace switcher",
                  desc: "Jump seamlessly between active team projects.",
                },
                {
                  title: "Configure drag & reorder",
                  desc: "Persist exact task order across status columns.",
                },
              ]}
            />
          </div>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-3">
          <FeatureCard
            icon={<FolderKanban className="size-4 text-foreground" />}
            title="Focused workspaces"
            description="Keep separate projects cleanly isolated and switch between them in one click."
          />
          <FeatureCard
            icon={<Columns3 className="size-4 text-foreground" />}
            title="Effortless boards"
            description="Drag cards across stages or advance them forward with a single click."
          />
          <FeatureCard
            icon={<Users className="size-4 text-foreground" />}
            title="Built for momentum"
            description="No bloated menus or clutter—just the clarity you need to finish work."
          />
        </div>
      </div>
    </div>
  );
}

type PreviewColumnProps = {
  label: string;
  count: number;
  icon: React.ReactNode;
  items: { title: string; desc: string; active?: boolean }[];
};

function PreviewColumn({ label, count, icon, items }: PreviewColumnProps) {
  return (
    <div className="flex flex-col gap-2.5 rounded-xl border border-border/60 bg-muted/45 p-3">
      <div className="flex items-center justify-between px-0.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
          {icon}
          <span>{label}</span>
        </div>
        <span className="rounded-full bg-background px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
          {count}
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <div
            key={item.title}
            className={`rounded-lg border bg-card p-3 shadow-2xs ${
              item.active ? "border-amber-500/40 ring-1 ring-amber-500/15" : "border-border/70"
            }`}
          >
            <p className="text-xs font-medium text-foreground">{item.title}</p>
            <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

type FeatureCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="flex flex-col gap-2.5 rounded-xl border border-border/70 bg-card p-5 shadow-2xs">
      <div className="flex size-9 items-center justify-center rounded-lg border border-border/70 bg-muted/60">
        {icon}
      </div>
      <div className="space-y-1">
        <h2 className="text-sm font-semibold text-foreground">{title}</h2>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}
