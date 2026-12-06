import Link from "next/link";
import { AlertCircle, ArrowLeft, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { prisma } from "@/utils/prismaClient";

import { CreateTaskDialog } from "../components/CreateTaskDialog";
import { TaskDetailsDialog } from "../components/TaskDetailsDialog";
import { TaskLists } from "./TaskLists";

type Props = {
  userId: string;
  workspaceId: number;
  taskId?: number;
};

export async function WorkspaceView({ userId, workspaceId, taskId }: Props) {
  const workspace = await prisma.userWorkspace.findFirst({
    where: {
      workspaceId,
      userId,
    },
    include: {
      workspace: true,
    },
  });

  if (!workspace) {
    return (
      <div className="flex flex-1 items-center justify-center py-12">
        <div className="flex max-w-sm flex-col items-center gap-4 rounded-2xl border border-border/80 bg-card p-8 text-center shadow-xs">
          <div className="flex size-11 items-center justify-center rounded-xl border border-border/70 bg-muted/70 text-muted-foreground">
            <AlertCircle className="size-5" />
          </div>
          <div className="space-y-1">
            <h1 className="text-base font-semibold text-foreground">
              Workspace not found
            </h1>
            <p className="text-sm text-muted-foreground">
              This workspace doesn&apos;t exist or you don&apos;t have access to
              it.
            </p>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/workspaces">
              <ArrowLeft className="size-4" />
              Back to Workspaces
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const statuses = await prisma.status.findMany({
    orderBy: { sortOrder: "asc" },
  });

  const tasks = await prisma.task.findMany({
    where: { workspaceId, deletedAt: null },
    include: {
      status: true,
    },
    orderBy: [{ sortOrder: "desc" }, { updatedAt: "desc" }],
  });

  const tasksByStatusList = statuses
    .map(({ id, name }) => {
      const tasksOfStatus: typeof tasks = [];
      tasks.forEach((task) => {
        if (task.status.id === id) {
          tasksOfStatus.push(task);
        }
      });

      return {
        id,
        name,
        tasks: tasksOfStatus,
      };
    })
    .map(({ id, name, tasks }) => ({
      id,
      name,
      tasks: tasks.map((task) => ({
        ...task,
        sortOrder: task.sortOrder.toString(),
      })),
    }));

  if (!!taskId && !tasks.some(({ id }) => id === taskId)) {
    return (
      <div className="flex flex-1 items-center justify-center py-12">
        <div className="flex max-w-sm flex-col items-center gap-4 rounded-2xl border border-border/80 bg-card p-8 text-center shadow-xs">
          <div className="flex size-11 items-center justify-center rounded-xl border border-border/70 bg-muted/70 text-muted-foreground">
            <AlertCircle className="size-5" />
          </div>
          <div className="space-y-1">
            <h1 className="text-base font-semibold text-foreground">
              Task not found
            </h1>
            <p className="text-sm text-muted-foreground">
              This task may have been deleted or moved out of this workspace.
            </p>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href={`/workspaces/${workspaceId}`}>
              <ArrowLeft className="size-4" />
              Back to Workspace
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const selectedTask = tasks.find(({ id }) => id === taskId);

  const clientSelectedTask = selectedTask
    ? // eslint-disable-next-line @typescript-eslint/no-unused-vars
      (({ sortOrder, ...rest }) => rest)(selectedTask)
    : undefined;

  const totalTasks = tasks.length;
  const finishedStatusId = statuses[statuses.length - 1]?.id;
  const finishedCount = finishedStatusId
    ? tasks.filter((task) => task.statusId === finishedStatusId).length
    : 0;
  const progressPercent =
    totalTasks > 0 ? Math.round((finishedCount / totalTasks) * 100) : 0;

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {workspace.workspace.name}
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="size-3.5 text-emerald-600 dark:text-emerald-400" />
              {totalTasks === 0
                ? "No tasks yet"
                : `${finishedCount} of ${totalTasks} finished`}
            </span>
            {totalTasks > 0 && (
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-24 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <span className="tabular-nums">{progressPercent}%</span>
              </div>
            )}
          </div>
        </div>

        <CreateTaskDialog workspaceId={workspaceId} />
      </div>

      <TaskLists
        workspaceId={workspaceId}
        tasksByStatusList={tasksByStatusList}
        statuses={statuses}
      />

      <TaskDetailsDialog
        task={clientSelectedTask}
        viewPath={`/workspaces/${workspaceId}`}
      />
    </div>
  );
}
