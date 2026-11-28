import { auth } from "@clerk/nextjs/server";

import { Card, CardContent } from "@/components/ui/card";

import { CreateTaskDialog } from "../components/CreateWorkspaceDialog";

export default async function Page() {
  const { isAuthenticated, userId } = await auth();

  if (!isAuthenticated || !userId) return null;

  return (
    <Card>
      <CardContent>
        <CreateTaskDialog />
      </CardContent>
    </Card>
  );
}
