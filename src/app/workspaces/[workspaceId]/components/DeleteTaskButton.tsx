"use client";

import { useActionState } from "react";
import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

import { deleteTask } from "../db/deleteTask";

type Props = {
  workspaceId: number;
  taskId: number;
};

export function DeleteTaskButton({ workspaceId, taskId }: Props) {
  const deleteTaskWithIds = deleteTask
    .bind(null, workspaceId)
    .bind(null, taskId);

  const [, formAction, isPending] = useActionState(deleteTaskWithIds, null);

  return (
    <form action={formAction}>
      <Button
        type="submit"
        variant="ghost"
        disabled={isPending}
        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
      >
        {isPending ? (
          <>
            <Spinner className="size-4" />
            Deleting...
          </>
        ) : (
          <>
            <Trash2 className="size-4" />
            Delete
          </>
        )}
      </Button>
    </form>
  );
}
