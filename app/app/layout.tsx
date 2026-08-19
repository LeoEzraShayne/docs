import type { Metadata } from "next";
import { AuthGate } from "@/components/auth-gate";
import { WorkspaceSidebar } from "@/components/workspace-sidebar";
import { noIndexMetadata } from "@/lib/seo";

export const metadata: Metadata = noIndexMetadata({
  title: "ワークスペース",
  description: "Docsで案件と生成文書を管理するワークスペースです。",
  path: "/app",
});

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGate>
      <div className="grid gap-6 py-8 lg:grid-cols-[260px_minmax(0,1fr)]">
        <WorkspaceSidebar />
        <div>{children}</div>
      </div>
    </AuthGate>
  );
}
