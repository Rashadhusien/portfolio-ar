import { AdminShell } from "@/components/admin/layout/admin-shell";

/** Admin panel: same identity as the site (brand on <body>), mobile first. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
