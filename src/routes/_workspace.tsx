import { createFileRoute, Outlet } from '@tanstack/react-router';
import { WorkspaceShell } from '@/components/workspace-shell';

export const Route = createFileRoute('/_workspace')({
  component: WorkspaceLayout,
});

function WorkspaceLayout() {
  return <WorkspaceShell><Outlet /></WorkspaceShell>;
}
