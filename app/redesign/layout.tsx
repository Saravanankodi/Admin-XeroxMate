import type { ReactNode } from "react";
import { RedesignShell } from "./_components/redesign-shell";

export default function RedesignLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <RedesignShell>{children}</RedesignShell>;
}
