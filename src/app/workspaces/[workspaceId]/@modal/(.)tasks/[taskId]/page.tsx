import { auth } from "@clerk/nextjs/server";

import { SignInPrompt } from "@/components/SignInPrompt";
import { prisma } from "@/utils/prismaClient";

import { TaskDetailsDialog } from "../../../components/TaskDetailsDialog";

type PageParams = {
  workspaceId: string;
  taskId: string;
};

export default async function Page({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { isAuthenticated, userId } = await auth();

  if (!isAuthenticated || !userId) return <SignInPrompt />;

  const { workspaceId, taskId } = await params;

  const task = await prisma.task.findFirst({
    where: {
      id: Number(taskId),
      workspaceId: Number(workspaceId),
      deletedAt: null,
      workspace: { userWorkspace: { some: { userId } } },
    },
    include: {
      status: true,
    },
  });

  if (!task) return null;

  const { sortOrder: __sortOrder, ...clientTask } = task;

  return <TaskDetailsDialog task={clientTask} />;
}
