"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useClerk } from "@clerk/nextjs";
import { toast } from "sonner";
import {
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Pencil,
} from "lucide-react";

import { Status, Task } from "@prisma-generated/client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

import { DeleteTaskButton } from "../components/DeleteTaskButton";
import { taskSchema, CreateTaskFormData } from "../schemas/createTaskFormData";
import { updateTask } from "../db/updateTask";

type Props = {
  task?: Omit<Task, "sortOrder"> & { status?: Status };
  viewPath?: string;
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

function StatusBadge({ name }: { name: string }) {
  const normalized = name.toLowerCase();

  if (normalized === "finished" || normalized === "done") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
        <CheckCircle2 className="size-3" />
        {name}
      </span>
    );
  }

  if (normalized === "doing" || normalized === "in progress") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-400">
        <Clock className="size-3" />
        {name}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
      <Circle className="size-3" />
      {name}
    </span>
  );
}

export function TaskDetailsDialog({ task, viewPath }: Props) {
  const router = useRouter();
  const { signOut } = useClerk();
  const [isEditMode, setIsEditMode] = useState(false);
  const open = !!task;

  const { register, handleSubmit, reset, formState } =
    useForm<CreateTaskFormData>({
      resolver: zodResolver(taskSchema),
      defaultValues: {
        name: task?.title || "",
        description: task?.description || "",
      },
    });

  const { errors, isSubmitting, isDirty } = formState;

  if (!open) return null;

  const onSubmit = async (data: CreateTaskFormData) => {
    const result = await updateTask({
      taskId: task.id,
      workspaceId: task.workspaceId,
      data,
    });

    if (result.success) {
      setIsEditMode(false);
      reset({
        name: result.data.title,
        description: result.data.description,
      });
      toast.success("Task updated successfully!", { duration: 3000 });
    } else {
      switch (result.error) {
        case "SESSION_EXPIRED":
          toast.error(
            <div>
              Your session has expired.{" "}
              <button
                onClick={() => signOut({ redirectUrl: window.location.href })}
                className="font-semibold underline"
              >
                Sign in again
              </button>
            </div>,
            { duration: 10000 },
          );
          break;
        case "WORKSPACE_ACCESS_DENIED":
          toast.error("You don't have access to this workspace.", {
            duration: 5000,
          });
          break;
        case "TASK_NOT_FOUND":
          toast.error("This task was not found or has been deleted.", {
            duration: 5000,
          });
          break;
        case "VALIDATION_ERROR":
          toast.error("Please check the form for errors.", { duration: 5000 });
          break;
        case "UNKNOWN_ERROR":
        default:
          toast.error("Something went wrong. Please try again.", {
            duration: 5000,
          });
          break;
      }
    }
  };

  const handleCancel = () => {
    if (isDirty) {
      const confirmed = window.confirm(
        "You have unsaved changes. Are you sure you want to cancel?",
      );
      if (!confirmed) return;
    }

    reset({
      name: task.title,
      description: task.description,
    });
    setIsEditMode(false);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      if (isEditMode && isDirty) {
        const confirmed = window.confirm(
          "You have unsaved changes. Are you sure you want to close?",
        );
        if (!confirmed) return;
      }

      if (viewPath) {
        router.push(viewPath);
      } else {
        router.back();
      }
    }
  };

  const hasDescription = task.description.trim().length > 0;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        {!isEditMode ? (
          <>
            <DialogHeader className="gap-3 text-left">
              <div className="flex flex-wrap items-center gap-2.5 pr-6">
                {task.status && <StatusBadge name={task.status.name} />}
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="size-3" />
                  Updated {dateFormatter.format(new Date(task.updatedAt))}
                </span>
              </div>
              <DialogTitle className="text-xl leading-snug break-words">
                {task.title}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-2 py-1">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Description
              </p>
              <div
                className={cn(
                  "rounded-lg border border-border/70 bg-muted/35 p-3.5 text-sm leading-relaxed whitespace-pre-wrap break-words",
                  !hasDescription && "italic text-muted-foreground",
                )}
              >
                {hasDescription
                  ? task.description
                  : "No description provided."}
              </div>
            </div>

            <DialogFooter className="border-t border-border/60 pt-4 sm:justify-between">
              <DeleteTaskButton
                workspaceId={task.workspaceId}
                taskId={task.id}
              />
              <Button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setIsEditMode(true);
                }}
              >
                <Pencil className="size-3.5" />
                Edit Task
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Edit Task</DialogTitle>
              <DialogDescription>
                Update the title or description for this task.
              </DialogDescription>
            </DialogHeader>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-4 pt-2"
              id="edit-task-form"
            >
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="edit-task-name"
                  className="text-sm font-medium text-foreground"
                >
                  Title
                </label>
                <Input
                  id="edit-task-name"
                  placeholder="What needs to be finished?"
                  aria-invalid={!!errors.name}
                  {...register("name")}
                  disabled={isSubmitting}
                />
                {errors.name && (
                  <p className="text-xs text-destructive">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="edit-task-description"
                  className="text-sm font-medium text-foreground"
                >
                  Description
                </label>
                <Textarea
                  id="edit-task-description"
                  placeholder="Add helpful context, links, or notes..."
                  rows={4}
                  className="min-h-24 resize-y"
                  aria-invalid={!!errors.description}
                  {...register("description")}
                  disabled={isSubmitting}
                />
                {errors.description && (
                  <p className="text-xs text-destructive">
                    {errors.description.message}
                  </p>
                )}
              </div>
            </form>

            <DialogFooter className="pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                form="edit-task-form"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Spinner className="size-4" />
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
