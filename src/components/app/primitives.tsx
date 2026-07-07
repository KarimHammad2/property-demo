import { cn } from "@/lib/utils";

export function PageHeader({
  title, description, breadcrumb, actions,
}: {
  title: string;
  description?: string;
  breadcrumb?: string[];
  actions?: React.ReactNode;
}) {
  return (
    <div className="border-b border-border bg-surface">
      <div className="px-4 pb-4 pt-4 sm:px-6 sm:pt-5 lg:px-8">
        {breadcrumb && breadcrumb.length > 0 && (
          <div className="mb-2 flex flex-wrap items-center gap-1.5 text-[12px] text-muted-foreground">
            {breadcrumb.map((b, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <span className={cn(i === breadcrumb.length - 1 && "font-medium text-foreground")}>{b}</span>
                {i < breadcrumb.length - 1 && <span className="text-muted-foreground/50">/</span>}
              </span>
            ))}
          </div>
        )}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div className="min-w-0">
            <h1 className="truncate text-xl font-semibold tracking-tight text-foreground sm:text-[24px]">{title}</h1>
            {description && <p className="mt-1 text-[13px] text-muted-foreground">{description}</p>}
          </div>
          {actions && (
            <div className="flex w-full shrink-0 flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
              {actions}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function PageBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6", className)}>{children}</div>;
}

export function Btn({
  children, variant = "default", size = "md", className, ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "default" | "primary" | "ghost" | "outline" | "ai"; size?: "sm" | "md" }) {
  const base = "inline-flex items-center justify-center gap-1.5 rounded-md font-medium transition disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background";
  const variants = {
    default: "border border-border bg-surface text-foreground hover:bg-accent",
    primary: "bg-primary text-primary-foreground hover:brightness-105 font-semibold",
    outline: "border border-border-strong bg-transparent text-foreground hover:bg-accent",
    ghost: "text-muted-foreground hover:bg-accent hover:text-foreground",
    ai: "bg-ai text-ai-foreground hover:brightness-105 font-semibold",
  } as const;
  const sizes = { sm: "h-7 px-2.5 text-xs", md: "h-9 px-3.5 text-[13px]" } as const;
  return <button className={cn(base, variants[variant], sizes[size], className)} {...props}>{children}</button>;
}

export function Badge({
  tone = "neutral", children, className,
}: {
  tone?: "neutral" | "primary" | "success" | "warning" | "destructive" | "info" | "ai";
  children: React.ReactNode;
  className?: string;
}) {
  const map = {
    neutral: "bg-muted text-muted-foreground border-border",
    primary: "bg-primary/10 text-primary border-primary/25",
    success: "bg-success/10 text-success border-success/25",
    warning: "bg-warning/15 text-[oklch(0.45_0.12_75)] dark:text-warning border-warning/25",
    destructive: "bg-destructive/10 text-destructive border-destructive/25",
    info: "bg-info/10 text-info border-info/25",
    ai: "bg-ai/10 text-ai border-ai/25",
  } as const;
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold", map[tone], className)}>
      {children}
    </span>
  );
}

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("rounded-md border border-border bg-card shadow-sm", className)}>{children}</div>;
}

export function CardHeader({ title, description, action, className }: { title: React.ReactNode; description?: string; action?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-start justify-between gap-4 border-b border-border px-5 py-4", className)}>
      <div className="min-w-0">
        <div className="text-sm font-semibold text-foreground">{title}</div>
        {description && <div className="mt-0.5 text-xs text-muted-foreground">{description}</div>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function EmptyState({ icon, title, description, action }: { icon: React.ReactNode; title: string; description: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-md border border-border bg-surface-muted text-muted-foreground">
        {icon}
      </div>
      <div className="text-sm font-semibold text-foreground">{title}</div>
      <div className="mt-1 max-w-sm text-xs text-muted-foreground">{description}</div>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
