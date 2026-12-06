import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { ChevronRight } from "lucide-react";

import { prisma } from "@/utils/prismaClient";

import { CreateWorkspaceDialog } from "../../components/CreateWorkspaceDialog";
import { WorkspaceSelect } from "./components/WorkspaceSelect";

type PageParams = {
  params: Promise<{ workspaceId: string }>;
};

export default async function Page({ params }: PageParams) {
  const { workspaceId } = await params;
  const { isAuthenticated, userId } = await auth();

  if (!isAuthenticated || !userId) return null;

  const workspaces = await prisma.userWorkspace.findMany({
    include: {
      workspace: true,
    },
    where: {
      userId,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });

  const currentWorkspace = workspaces.find(
    ({ workspaceId: wsId }) => wsId === Number(workspaceId),
  );
  if (!currentWorkspace) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4">
      <div className="flex items-center gap-2 text-sm">
        <Link
          href="/workspaces"
          className="font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Workspaces
        </Link>
        <ChevronRight className="size-4 text-muted-foreground/60" />
        <WorkspaceSelect
          currentWorkspace={{
            id: currentWorkspace.workspaceId,
            name: currentWorkspace.workspace.name,
          }}
          workspaces={workspaces.map(({ workspaceId, workspace: { name } }) => ({
            id: workspaceId,
            name,
          }))}
        />
      </div>

      <CreateWorkspaceDialog variant="outline" size="sm" />
    </div>
  );
}
