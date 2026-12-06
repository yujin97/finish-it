"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";

import { cn } from "@/lib/utils";

import { TaskActionButton } from "./TaskActionButton";

type Props = {
  workspaceId: number;
  taskId: number;
  sortId: string;
  title: string;
  description: string;
  nextStatusId?: number;
  nextStatusName?: string;
};

export function TaskCard({
  workspaceId,
  taskId,
  sortId,
  title,
  description,
  nextStatusId,
  nextStatusName,
}: Props) {
  const shouldPreventClickRef = useRef(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: sortId,
  });

  useEffect(() => {
    if (isDragging) {
      shouldPreventClickRef.current = true;
    } else if (shouldPreventClickRef.current) {
      const timer = setTimeout(() => {
        shouldPreventClickRef.current = false;
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isDragging]);

  const dragStyles = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const hasDescription = description.trim().length > 0;

  return (
    <Link
      href={`/workspaces/${workspaceId}/tasks/${taskId}`}
      onClickCapture={(event) => {
        if (shouldPreventClickRef.current) {
          event.preventDefault();
        }
      }}
      {...attributes}
      {...listeners}
      ref={setNodeRef}
      style={dragStyles}
      className={cn(
        "group block rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isDragging ? "z-50 cursor-grabbing" : "cursor-pointer",
      )}
    >
      <div
        className={cn(
          "rounded-lg border border-border/80 bg-card p-3.5 shadow-2xs transition-all duration-150",
          "group-hover:border-foreground/20 group-hover:shadow-sm",
          isDragging && "opacity-70 shadow-lg ring-2 ring-primary/25",
        )}
      >
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-medium leading-snug text-foreground line-clamp-2 break-words">
            {title}
          </h3>
          <GripVertical
            aria-hidden
            className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/45 opacity-0 transition-opacity group-hover:opacity-100"
          />
        </div>

        {hasDescription && (
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground line-clamp-3 break-words">
            {description}
          </p>
        )}

        {!!nextStatusId && (
          <div className="mt-3 flex items-center justify-end border-t border-border/50 pt-2.5">
            <TaskActionButton
              label={nextStatusName ? `Move to ${nextStatusName}` : "Next"}
              taskId={taskId}
              workspaceId={workspaceId}
              nextStatusId={nextStatusId}
              nextStatusName={nextStatusName}
            />
          </div>
        )}
      </div>
    </Link>
  );
}
