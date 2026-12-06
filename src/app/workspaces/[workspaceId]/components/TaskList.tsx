"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Task } from "@prisma-generated/client";
import { CheckCircle2, Circle, Clock } from "lucide-react";

import { cn } from "@/lib/utils";

import { TaskCard } from "./TaskCard";

type ClientTask = Omit<Task, "sortOrder"> & {
  sortOrder: string;
};

type SortableTask = ClientTask & {
  sortId: string;
};

type Props = {
  statusId: string;
  statusName: string;
  tasks: SortableTask[];
  nextStatusId?: number;
  nextStatusName?: string;
};

function StatusIcon({ statusName }: { statusName: string }) {
  const normalized = statusName.toLowerCase();

  if (normalized === "finished" || normalized === "done") {
    return (
      <CheckCircle2 className="size-4 text-emerald-600 dark:text-emerald-400" />
    );
  }

  if (normalized === "doing" || normalized === "in progress") {
    return <Clock className="size-4 text-amber-500 dark:text-amber-400" />;
  }

  return <Circle className="size-4 text-slate-400 dark:text-slate-500" />;
}

export function TaskList({
  statusId,
  statusName,
  tasks,
  nextStatusId,
  nextStatusName,
}: Props) {
  const { isOver, setNodeRef } = useDroppable({ id: statusId });

  const sortableItems = tasks.map(({ sortId }) => sortId);

  return (
    <section
      ref={setNodeRef}
      aria-label={statusName}
      className={cn(
        "flex min-h-[240px] flex-col rounded-xl border border-border/70 bg-muted/45 p-3.5 transition-all duration-200 md:min-h-[calc(100vh-19rem)]",
        isOver && "border-primary/40 bg-primary/[0.04] ring-2 ring-primary/15",
      )}
    >
      <div className="mb-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <StatusIcon statusName={statusName} />
          <h2 className="text-sm font-semibold tracking-tight text-foreground">
            {statusName}
          </h2>
        </div>
        <span className="rounded-full border border-border/70 bg-background px-2 py-0.5 text-xs font-medium text-muted-foreground tabular-nums">
          {tasks.length}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2.5">
        <SortableContext
          items={sortableItems}
          strategy={verticalListSortingStrategy}
        >
          {tasks.length === 0 ? (
            <div
              className={cn(
                "flex flex-1 items-center justify-center rounded-lg border border-dashed border-border/80 bg-background/40 px-4 py-10 text-center text-xs text-muted-foreground transition-colors",
                isOver && "border-primary/40 bg-primary/[0.03] text-foreground",
              )}
            >
              {isOver ? "Drop task here" : `No tasks in ${statusName}`}
            </div>
          ) : (
            tasks.map(
              ({ id: taskId, sortId, title, description, workspaceId }) => (
                <TaskCard
                  key={taskId}
                  sortId={sortId}
                  taskId={taskId}
                  workspaceId={workspaceId}
                  title={title}
                  description={description}
                  nextStatusId={nextStatusId}
                  nextStatusName={nextStatusName}
                />
              ),
            )
          )}
        </SortableContext>
      </div>
    </section>
  );
}
