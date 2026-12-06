import { auth } from "@clerk/nextjs/server";
import Link from "next/link";
import { ArrowRight, Calendar, FolderKanban, ListTodo } from "lucide-react";

import { SignInPrompt } from "@/components/SignInPrompt";
import { prisma } from "@/utils/prismaClient";

import { CreateWorkspaceDialog } from "./components/CreateWorkspaceDialog";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export default async function Page() {
  const { isAuthenticated, userId } = await auth();

  if (!isAuthenticated || !userId) return <SignInPrompt />;

  const workspaces = await prisma.userWorkspace.findMany({
    include: {
      workspace: {
        include: {
          _count: {
            select: {
              tasks: {
                where: {
                  deletedAt: null,
                },
              },
            },
          },
        },
      },
    },
    where: {
      userId,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });

  return (
    <div className="flex flex-1 flex-col gap-6 sm:gap-8">
      <div className="flex flex-col gap-4 border-b border-border/70 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Workspaces
          </h1>
          <p className="text-sm text-muted-foreground">
            {workspaces.length === 0
              ? "Create your first workspace to start organizing tasks."
              : `You have ${workspaces.length} active ${
                  workspaces.length === 1 ? "workspace" : "workspaces"
                }.`}
          </p>
        </div>
        <CreateWorkspaceDialog />
      </div>

      {workspaces.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
          <div className="flex size-12 items-center justify-center rounded-xl border border-border/70 bg-muted/70 text-muted-foreground">
            <FolderKanban className="size-6" />
          </div>
          <div className="max-w-sm space-y-1">
            <h2 className="text-base font-semibold text-foreground">
              No workspaces yet
            </h2>
            <p className="text-sm text-muted-foreground">
              Workspaces keep your projects, boards, and tasks neatly organized
              in one focused place.
            </p>
          </div>
          <CreateWorkspaceDialog label="Create your first workspace" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {workspaces.map(
            ({ workspaceId, workspace: { name, updatedAt, _count } }) => {
              const taskCount = _count.tasks;

              return (
                <Link
                  key={workspaceId}
                  href={`/workspaces/${workspaceId}`}
                  className="group flex flex-col justify-between gap-5 rounded-xl border border-border/80 bg-card p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-muted/70 text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <FolderKanban className="size-5" />
                      </div>
                      <h2 className="truncate text-base font-semibold text-foreground">
                        {name}
                      </h2>
                    </div>
                    <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground/60 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </div>

                  <div className="flex items-center justify-between border-t border-border/60 pt-3.5 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <ListTodo className="size-3.5" />
                      {taskCount} {taskCount === 1 ? "task" : "tasks"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="size-3.5" />
                      {dateFormatter.format(updatedAt)}
                    </span>
                  </div>
                </Link>
              );
            },
          )}
        </div>
      )}
    </div>
  );
}
