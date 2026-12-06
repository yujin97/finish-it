"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

import { taskSchema, CreateTaskFormData } from "../schemas/createTaskFormData";
import { createTask } from "../db/createTask";

type Props = {
  workspaceId: number;
};

export function CreateTaskDialog({ workspaceId }: Props) {
  const [open, setOpen] = useState(false);

  const { register, handleSubmit, reset, formState } =
    useForm<CreateTaskFormData>({
      resolver: zodResolver(taskSchema),
    });

  const { isSubmitting, errors } = formState;

  const onSubmit = async (data: CreateTaskFormData) => {
    const newTaskId = await createTask({ data, workspaceId });
    if (!!newTaskId) {
      setOpen(false);
      reset();
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (!nextOpen) reset();
      }}
    >
      <DialogTrigger asChild>
        <Button className="shrink-0 self-start sm:self-auto">
          <Plus className="size-4" />
          New Task
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[460px]">
        <DialogHeader>
          <DialogTitle>Create a new task</DialogTitle>
          <DialogDescription>
            Add a task to your workspace board. You can drag it between columns
            anytime.
          </DialogDescription>
        </DialogHeader>
        <form
          className="flex flex-col gap-4 pt-2"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="flex flex-col gap-2">
            <label
              htmlFor="task-name"
              className="text-sm font-medium text-foreground"
            >
              Title
            </label>
            <Input
              id="task-name"
              placeholder="What needs to be finished?"
              aria-invalid={!!errors.name}
              disabled={isSubmitting}
              required
              {...register("name")}
            />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="task-description"
              className="text-sm font-medium text-foreground"
            >
              Description{" "}
              <span className="font-normal text-muted-foreground">
                (optional)
              </span>
            </label>
            <Textarea
              id="task-description"
              placeholder="Add helpful context, links, or notes..."
              rows={4}
              className="min-h-24 resize-y"
              aria-invalid={!!errors.description}
              disabled={isSubmitting}
              {...register("description")}
            />
            {errors.description && (
              <p className="text-xs text-destructive">
                {errors.description.message}
              </p>
            )}
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Spinner className="size-4" />
                  Creating...
                </>
              ) : (
                "Create Task"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
