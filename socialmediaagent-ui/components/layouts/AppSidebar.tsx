"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, ChartNoAxesColumn, Building2, Workflow, PenSquare, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const baseLinks = [
  { href: "/company", label: "Company", icon: Building2 },
  { href: "/brand-voice", label: "Brand Voice", icon: Sparkles },
  { href: "/platforms", label: "Platforms", icon: Workflow },
  { href: "/posts", label: "Posts", icon: PenSquare },
  { href: "/calendar", label: "Content Calendar", icon: CalendarDays },
  { href: "/analytics", label: "Reports", icon: ChartNoAxesColumn },
];

type AppSidebarProps = {
  className?: string;
  onNavigate?: () => void;
};

export function AppSidebar({ className, onNavigate }: AppSidebarProps) {
  const pathname = usePathname();
  const links = baseLinks;

  return (
    <aside
      className={cn(
        "flex h-full w-[240px] flex-col border-r border-[#254030] bg-[#132219] px-4 py-6 text-[#F4F3EE]",
        className,
      )}
    >
      <div className="mb-8 flex items-center gap-3 border-b border-[#254030] px-2 pb-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#22C55E]/40 bg-[#1D3527] text-[#F4F3EE]">
          <Sparkles size={17} />
        </div>
        <div>
          <h2 className="font-[family-name:var(--font-source-serif)] text-xl font-bold tracking-tight text-white">
            SocialAgent
          </h2>
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#A3B8AA]">
            Newsroom Desk
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {links.map((link) => {
          const active = pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center justify-between rounded-sm px-3 py-2.5 text-sm font-medium tracking-tight transition-colors",
                active
                  ? "bg-[#1D3527] font-semibold text-white"
                  : "text-[#B5C6BA] hover:bg-[#1A2E22] hover:text-white",
              )}
            >
              <span className="flex items-center gap-3">
                <link.icon size={16} />
                {link.label}
              </span>
              {active ? <span className="size-1.5 rounded-full bg-[#DC2626]" aria-hidden /> : null}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
