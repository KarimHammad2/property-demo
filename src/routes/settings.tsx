import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { User, Building2, Bell, Lock, CreditCard, Users, Plug, Sparkles, Check } from "@/lib/icons";
import { PageHeader, PageBody, Card, CardHeader, Badge, Btn } from "@/components/app/primitives";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings · PropertyOS" }] }),
  component: SettingsPage,
});

const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "workspace", label: "Workspace", icon: Building2 },
  { id: "team", label: "Team & roles", icon: Users },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Lock },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "integrations", label: "Integrations", icon: Plug },
  { id: "ai", label: "AI preferences", icon: Sparkles },
];

function SettingsPage() {
  const [tab, setTab] = useState("workspace");

  return (
    <>
      <PageHeader title="Settings" description="Manage your workspace, team and integrations" breadcrumb={["Intelligence", "Settings"]} />
      <PageBody>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside>
            <ul className="space-y-0.5">
              {TABS.map((t) => (
                <li key={t.id}>
                  <button onClick={() => setTab(t.id)} className={`flex w-full items-center gap-2.5 rounded-md px-2.5 py-1.5 text-sm ${tab === t.id ? "bg-accent font-medium" : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"}`}>
                    <t.icon className="h-4 w-4" />{t.label}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <div className="space-y-4">
            <Card>
              <CardHeader title="Workspace" description="General information about your operator account" />
              <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
                <Field label="Workspace name" defaultValue="Halcyon Holdings" />
                <Field label="Workspace URL" defaultValue="halcyon.propertyos.app" />
                <Field label="Primary timezone" defaultValue="America/New_York" />
                <Field label="Currency" defaultValue="USD" />
                <Field label="Fiscal year start" defaultValue="January 1" />
                <Field label="Default language" defaultValue="English (US)" />
              </div>
              <div className="flex items-center justify-end gap-2 border-t border-border bg-surface-muted/60 px-5 py-3">
                <Btn variant="ghost">Cancel</Btn>
                <Btn variant="primary">Save changes</Btn>
              </div>
            </Card>

            <Card>
              <CardHeader title="Integrations" description="Channels and partners connected to your workspace" />
              <ul className="divide-y divide-border">
                {[
                  { name: "Airbnb", status: "Connected", desc: "Sync calendar, messages, reviews" },
                  { name: "Booking.com", status: "Connected", desc: "Reservations and inventory" },
                  { name: "VRBO", status: "Connected", desc: "Inventory and rates" },
                  { name: "Stripe", status: "Connected", desc: "Payments and payouts" },
                  { name: "QuickBooks", status: "Not connected", desc: "Accounting sync" },
                  { name: "WhatsApp Business", status: "Connected", desc: "Guest messaging" },
                ].map((i) => (
                  <li key={i.name} className="flex items-center gap-3 px-5 py-3.5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-muted text-sm font-semibold">{i.name[0]}</span>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium">{i.name}</div>
                      <div className="text-xs text-muted-foreground">{i.desc}</div>
                    </div>
                    {i.status === "Connected" ? (
                      <Badge tone="success"><Check className="h-3 w-3" />Connected</Badge>
                    ) : (
                      <Btn variant="default" size="sm">Connect</Btn>
                    )}
                  </li>
                ))}
              </ul>
            </Card>

            <Card>
              <CardHeader title="Plan" description="Enterprise · billed annually" action={<Btn variant="ghost" size="sm">Manage</Btn>} />
              <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-3">
                <Metric label="Units" value="135 / 250" />
                <Metric label="Team seats" value="24 / 50" />
                <Metric label="AI requests (mo)" value="18,420 / 50k" />
              </div>
            </Card>
          </div>
        </div>
      </PageBody>
    </>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue: string }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-muted-foreground">{label}</span>
      <input defaultValue={defaultValue} className="h-9 w-full rounded-md border border-border bg-surface px-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15" />
    </label>
  );
}
function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-3">
      <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 text-base font-semibold tabular-nums">{value}</div>
    </div>
  );
}
