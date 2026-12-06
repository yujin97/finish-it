"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

import {
  workspaceSchema,
  CreateWorkspaceFormData,
} from "../schemas/createWorkspaceFormData";
import { createWorkspace } from "../db/createWorkspace";

type Props = {
  variant?: "default" | "outline" | "secondary";
  size?: "default" | "sm";
  label?: string;
};

export function CreateWorkspaceDialog({
  variant = "default",
  size = "default",
  label = "New Workspace",
}: Props) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const { register, handleSubmit, reset, formState } =
    useForm<CreateWorkspaceFormData>({
      resolver: zodResolver(workspaceSchema),
    });

  const { isSubmitting, errors } = formState;

  const onSubmit = async (data: CreateWorkspaceFormData) => {
    const newWorkspaceId = await createWorkspace({ data });
    if (!!newWorkspaceId) {
      setOpen(false);
      reset();
      router.push(`/workspaces/${newWorkspaceId}`);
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
        <Button variant={variant} size={size} className="shrink-0">
          <Plus className="size-4" />
          {label}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create a new workspace</DialogTitle>
          <DialogDescription>
            Give your workspace a clear name to organize related tasks together.
          </DialogDescription>
        </DialogHeader>
        <form
          className="flex flex-col gap-5 pt-2"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="flex flex-col gap-2">
            <label
              htmlFor="workspace-name"
              className="text-sm font-medium text-foreground"
            >
              Workspace name
            </label>
            <Input
              id="workspace-name"
              placeholder="e.g. Product Launch, Personal, Q4 Goals"
              aria-invalid={!!errors.name}
              disabled={isSubmitting}
              required
              {...register("name")}
            />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>
          <DialogFooter>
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
                "Create Workspace"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
