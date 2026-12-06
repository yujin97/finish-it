"use client";

import { useRouter } from "next/navigation";
import { FolderKanban } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Workspace = {
  name: string;
  id: number;
};

type Props = {
  currentWorkspace: Workspace;
  workspaces: Workspace[];
};

export function WorkspaceSelect({ currentWorkspace, workspaces }: Props) {
  const router = useRouter();

  return (
    <Select
      value={`${currentWorkspace.id}`}
      onValueChange={(workspaceId) => {
        router.push(`/workspaces/${workspaceId}`);
      }}
    >
      <SelectTrigger
        size="sm"
        className="w-[190px] bg-card font-medium text-foreground shadow-2xs sm:w-[220px]"
      >
        <div className="flex items-center gap-2 truncate">
          <FolderKanban className="size-3.5 shrink-0 text-muted-foreground" />
          <SelectValue placeholder="Select workspace" />
        </div>
      </SelectTrigger>
      <SelectContent align="start">
        <SelectGroup>
          {workspaces.map(({ id, name }) => (
            <SelectItem key={id} value={`${id}`}>
              {name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
