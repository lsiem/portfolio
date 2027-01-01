import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "./icons";

/** Way back to the home page at the top of every sub-page. */
export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 py-2 font-medium text-muted underline-offset-4 hover:text-fg hover:underline"
    >
      <ArrowLeft />
      {children}
    </Link>
  );
}
