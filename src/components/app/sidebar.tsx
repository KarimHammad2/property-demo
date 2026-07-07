import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronsLeft, ChevronsRight, Building, Command } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/lib/mock-data";

const GROUPS = ["Overview", "Operations", "People", "Finance", "Workspace", "Intelligence"] as const;

export function SidebarNav({
  collapsed = false,
  onNavigate,
  onOpenPalette,
}: {
  collapsed?: boolean;
  onNavigate?: () => void;
  onOpenPalette?: () => void;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <>
      {/* Brand */}
      <div className={cn("flex h-14 items-center gap-3 px-4 border-b border-sidebar-border", collapsed && "justify-center px-0")}>
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
          <Building weight="fill" className="h-5 w-5" />
        </div>
        {!collapsed && (
          <div className="min-w-0 flex-1">
            <div className="truncate text-[15px] font-semibold text-sidebar-accent-foreground">Celestalink</div>
            <div className="truncate text-[11px] text-sidebar-foreground/60">PropertyOS</div>
          </div>
        )}
      </div>

      {/* Search / palette trigger */}
      {onOpenPalette && (
        !collapsed ? (
          <button
            onClick={onOpenPalette}
            className="mx-3 mt-3 flex items-center gap-2 rounded-md border border-sidebar-border bg-sidebar-accent/50 px-3 py-2 text-left text-xs text-sidebar-foreground/70 transition hover:border-sidebar-border hover:bg-sidebar-accent"
          >
            <Command weight="bold" className="h-3.5 w-3.5" />
            <span className="flex-1">Quick search</span>
            <kbd className="hidden rounded border border-sidebar-border bg-sidebar px-1.5 py-px font-mono text-[10px] text-sidebar-foreground/50 sm:inline">⌘K</kbd>
          </button>
        ) : (
          <button
            onClick={onOpenPalette}
            className="mx-auto mt-3 grid h-9 w-9 place-items-center rounded-md border border-sidebar-border text-sidebar-foreground/70 transition hover:bg-sidebar-accent"
            aria-label="Quick search"
          >
            <Command weight="bold" className="h-4 w-4" />
          </button>
        )
      )}

      {/* Nav */}
      <nav className="scrollbar-none mt-2 flex-1 overflow-y-auto px-2 pb-3">
        {GROUPS.map((group) => {
          const items = NAV_ITEMS.filter((i) => i.group === group);
          if (items.length === 0) return null;
          return (
            <div key={group} className="mt-4 first:mt-2">
              {!collapsed && (
                <div className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-sidebar-foreground/45">
                  {group}
                </div>
              )}
              <ul className="space-y-0.5">
                {items.map((item) => {
                  const active = pathname === item.to || (item.to !== "/" && pathname.startsWith(item.to));
                  const Icon = item.icon;
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={onNavigate}
                        className={cn(
                          "group relative flex items-center gap-3 rounded-md px-3 py-2.5 text-[13px] font-medium transition",
                          active
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "text-sidebar-foreground/75 hover:bg-sidebar-accent/70 hover:text-sidebar-accent-foreground",
                          collapsed && "justify-center px-0",
                        )}
                        title={collapsed ? item.label : undefined}
                      >
                        {active && !collapsed && (
                          <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r bg-primary" />
                        )}
                        <Icon
                          weight={active ? "fill" : "regular"}
                          className={cn(
                            "h-[18px] w-[18px] shrink-0",
                            active ? "text-primary" : "text-sidebar-foreground/60 group-hover:text-sidebar-foreground/90",
                          )}
                        />
                        {!collapsed && (
                          <>
                            <span className="flex-1 truncate">{item.label}</span>
                            {item.badge !== undefined && (
                              <span className="rounded-full bg-primary px-1.5 py-px text-[10px] font-semibold text-primary-foreground">
                                {item.badge}
                              </span>
                            )}
                          </>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>
    </>
  );
}

export function AppSidebar({
  collapsed,
  onToggle,
  onOpenPalette,
}: {
  collapsed: boolean;
  onToggle: () => void;
  onOpenPalette: () => void;
}) {
  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-screen shrink-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:flex",
        "flex-col transition-[width] duration-200 ease-out",
        collapsed ? "w-[68px]" : "w-[260px]",
      )}
    >
      <SidebarNav collapsed={collapsed} onOpenPalette={onOpenPalette} />

      {/* Collapse toggle */}
      <div className="border-t border-sidebar-border p-2">
        <button
          onClick={onToggle}
          className={cn(
            "flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs text-sidebar-foreground/60 transition hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            collapsed && "justify-center",
          )}
        >
          {collapsed ? <ChevronsRight weight="bold" className="h-4 w-4" /> : <ChevronsLeft weight="bold" className="h-4 w-4" />}
          {!collapsed && <span>Collapse sidebar</span>}
        </button>
      </div>
    </aside>
  );
}

export function useSidebarState() {
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => {
    const stored = typeof window !== "undefined" ? window.localStorage.getItem("sb-collapsed") : null;
    if (stored) setCollapsed(stored === "1");
  }, []);
  useEffect(() => {
    if (typeof window !== "undefined") window.localStorage.setItem("sb-collapsed", collapsed ? "1" : "0");
  }, [collapsed]);
  return { collapsed, toggle: () => setCollapsed((c) => !c) };
}
