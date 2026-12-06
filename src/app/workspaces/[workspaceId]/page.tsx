import { auth } from "@clerk/nextjs/server";

import { SignInPrompt } from "@/components/SignInPrompt";

import { WorkspaceView } from "./components/WorkspaceView";

type PageParams = {
  workspaceId: string;
};

export default async function Page({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { workspaceId } = await params;

  const { isAuthenticated, userId } = await auth();

  if (!isAuthenticated || !userId) return <SignInPrompt />;

  const workspaceIdNumber = Number(workspaceId);

  return <WorkspaceView workspaceId={workspaceIdNumber} userId={userId} />;
}
