"use client";

import { useActionState } from "react";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

import { updateTaskStatus } from "../actions/updateTaskStatus";

type Props = {
  label: string;
  taskId: number;
  nextStatusId: number;
  workspaceId: number;
  nextStatusName?: string;
};

export function TaskActionButton({
  label,
  taskId,
  nextStatusId,
  workspaceId,
  nextStatusName,
}: Props) {
  const actionWithIds = updateTaskStatus
    .bind(null, taskId)
    .bind(null, nextStatusId)
    .bind(null, workspaceId);
  const [, formAction, isPending] = useActionState(actionWithIds, null);

  const isFinishAction =
    nextStatusName?.toLowerCase() === "finished" ||
    nextStatusName?.toLowerCase() === "done";

  const buttonText = isFinishAction ? "Finish" : label;

  return (
    <form action={formAction}>
      <Button
        type="submit"
        variant="outline"
        size="sm"
        disabled={isPending}
        onPointerDown={(event) => {
          event.stopPropagation();
        }}
        onClick={(event) => {
          event.stopPropagation();
        }}
        className={cn(
          "h-7 gap-1.5 rounded-md px-2.5 text-xs font-medium shadow-none",
          isFinishAction &&
            "hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:hover:border-emerald-800 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-300",
        )}
      >
        {isPending ? (
          <>
            <Spinner className="size-3" />
            Moving...
          </>
        ) : (
          <>
            <span>{buttonText}</span>
            {isFinishAction ? (
              <Check className="size-3" />
            ) : (
              <ArrowRight className="size-3" />
            )}
          </>
        )}
      </Button>
    </form>
  );
}
