import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CalendarClock,
  CheckCircle2,
  CircleDollarSign,
  ClipboardList,
  Clock3,
  Package,
  Plus,
  Sparkles,
  Workflow,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const metrics = [
  {
    label: "Active orders",
    value: "—",
    note: "Connect the orders data source",
    icon: Package,
  },
  {
    label: "Outstanding payments",
    value: "—",
    note: "Connect the payments data source",
    icon: CircleDollarSign,
  },
  {
    label: "Production queue",
    value: "—",
    note: "Connect production jobs",
    icon: Workflow,
  },
  {
    label: "Due for delivery",
    value: "—",
    note: "Connect delivery schedules",
    icon: CalendarClock,
  },
];

const stages = [
  "Pending",
  "Preparing artwork",
  "In production",
  "Quality check",
  "Ready for pickup",
];

const shortcuts = [
  {
    label: "Tasks & work",
    description: "Review assigned work and priorities",
    href: "/tasks",
    icon: ClipboardList,
  },
  {
    label: "Calendar",
    description: "Review schedules and due dates",
    href: "/calendar",
    icon: CalendarClock,
  },
  {
    label: "Payments",
    description: "Review payment activity",
    href: "/payment-dashboard",
    icon: CircleDollarSign,
  },
  {
    label: "SavlyOS assistant",
    description: "Open the AI workspace",
    href: "/ai-chat",
    icon: Bot,
  },
];

function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Package;
  title: string;
  description: string;
}) {
  return (
    <div className="flex min-h-40 flex-col items-center justify-center rounded-xl border border-dashed bg-muted/20 px-5 py-8 text-center">
      <div className="mb-3 flex size-10 items-center justify-center rounded-full border bg-background">
        <Icon className="size-4 text-muted-foreground" />
      </div>
      <p className="text-sm font-medium">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

export function OperationsOverview() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-7 px-4 pb-8 pt-5 lg:px-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            <span>Workspace</span>
            <span aria-hidden="true">/</span>
            <span>Overview</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Business overview
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            A clear view of orders, production, payments, and what needs
            attention across your sublimation business.
          </p>
        </div>
        <Badge variant="outline" className="w-fit gap-1.5 rounded-full px-3 py-1.5">
          <span className="size-1.5 rounded-full bg-muted-foreground" />
          Live data connections pending
        </Badge>
      </section>

      <section aria-label="Business metrics" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ label, value, note, icon: Icon }) => (
          <Card key={label} className="rounded-xl border-border/70 shadow-none">
            <CardContent className="space-y-5 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">{label}</p>
                <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                  <Icon className="size-4 text-muted-foreground" />
                </div>
              </div>
              <div>
                <p className="text-3xl font-semibold tracking-tight tabular-nums">{value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{note}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.45fr_1fr]">
        <Card className="rounded-xl border-border/70 shadow-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div className="space-y-1">
              <CardTitle className="text-base">Production flow</CardTitle>
              <p className="text-sm text-muted-foreground">
                Follow each job from artwork to customer handoff.
              </p>
            </div>
            <Button asChild variant="ghost" size="sm" className="gap-1">
              <Link href="/tasks">
                View work <ArrowUpRight className="size-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {stages.map((stage, index) => (
              <div
                key={stage}
                className="flex items-center justify-between rounded-lg border border-border/60 px-3 py-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-medium text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate text-sm font-medium">{stage}</span>
                </div>
                <span className="text-sm tabular-nums text-muted-foreground">—</span>
              </div>
            ))}
            <p className="pt-1 text-xs text-muted-foreground">
              Stage totals will appear when production records are connected.
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border/70 shadow-none">
          <CardHeader className="space-y-1">
            <CardTitle className="text-base">Upcoming priorities</CardTitle>
            <p className="text-sm text-muted-foreground">
              Deadlines and work that may need attention.
            </p>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={Clock3}
              title="No schedule connected"
              description="Connect order due dates and production schedules to see upcoming priorities here."
            />
            <Button asChild variant="outline" className="mt-4 w-full">
              <Link href="/calendar">
                Open calendar <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.45fr_1fr]">
        <Card className="rounded-xl border-border/70 shadow-none">
          <CardHeader className="space-y-1">
            <CardTitle className="text-base">Recent activity</CardTitle>
            <p className="text-sm text-muted-foreground">
              A shared timeline of important business updates.
            </p>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={CheckCircle2}
              title="Activity will show here"
              description="Order updates, payment events, and production changes will appear once their sources are connected."
            />
          </CardContent>
        </Card>

        <Card className="rounded-xl border-border/70 shadow-none">
          <CardHeader className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-muted-foreground" />
              <CardTitle className="text-base">Your workspace</CardTitle>
            </div>
            <p className="text-sm text-muted-foreground">
              Jump into the work that keeps your business moving.
            </p>
          </CardHeader>
          <CardContent className="space-y-2">
            {shortcuts.map(({ label, description, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                className="group flex items-center gap-3 rounded-lg border border-border/60 p-3 transition-colors hover:bg-muted/50"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                  <Icon className="size-4 text-muted-foreground" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium">{label}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {description}
                  </span>
                </span>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            ))}
          </CardContent>
        </Card>
      </section>

      <div className="flex flex-col gap-2 rounded-xl border border-dashed px-4 py-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>Dashboard structure is ready; operational figures are intentionally not mocked.</span>
        <span className="inline-flex items-center gap-1.5">
          <Plus className="size-3.5" />
          Data integration is a separate implementation step
        </span>
      </div>
    </div>
  );
}
