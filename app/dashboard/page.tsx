import {
  Bell,
  Blocks,
  Bot,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  FileText,
  LayoutDashboard,
  Layers3,
  MessageSquareText,
  PanelLeft,
  PenTool,
  Plus,
  Search,
  Settings,
  Sparkles,
  StickyNote,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  color: string;
  active?: boolean;
};

type NavGroup = {
  label: string;
  items: NavItem[];
};

type Metric = {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
  color: string;
};

const navGroups: NavGroup[] = [
  {
    label: "Overview",
    items: [
      {
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        color: "text-sky-500 bg-sky-500/10",
        active: true,
      },
      {
        label: "Calendar",
        href: "/calendar",
        icon: CalendarDays,
        color: "text-emerald-500 bg-emerald-500/10",
      },
      {
        label: "Kanban/Task",
        href: "#kanban-task",
        icon: CheckCircle2,
        color: "text-amber-500 bg-amber-500/10",
      },
    ],
  },
  {
    label: "Create",
    items: [
      {
        label: "Notes",
        href: "#notes",
        icon: StickyNote,
        color: "text-violet-500 bg-violet-500/10",
      },
      {
        label: "Whiteboard",
        href: "#whiteboard",
        icon: PenTool,
        color: "text-rose-500 bg-rose-500/10",
      },
      {
        label: "Spaces/Pages",
        href: "#spaces-pages",
        icon: Layers3,
        color: "text-cyan-500 bg-cyan-500/10",
      },
    ],
  },
  {
    label: "AI",
    items: [
      {
        label: "AI Assistant",
        href: "#ai-assistant",
        icon: Bot,
        color: "text-fuchsia-500 bg-fuchsia-500/10",
      },
      {
        label: "AI Templates Builder",
        href: "#ai-templates-builder",
        icon: Blocks,
        color: "text-orange-500 bg-orange-500/10",
      },
    ],
  },
  {
    label: "Admin",
    items: [
      {
        label: "Settings",
        href: "#settings",
        icon: Settings,
        color: "text-stone-500 bg-stone-500/10",
      },
    ],
  },
];

const metrics: Metric[] = [
  {
    label: "Open tasks",
    value: "24",
    detail: "6 due this week",
    icon: CheckCircle2,
    color: "text-amber-600 bg-amber-100",
  },
  {
    label: "AI drafts",
    value: "12",
    detail: "3 ready to review",
    icon: Sparkles,
    color: "text-fuchsia-600 bg-fuchsia-100",
  },
  {
    label: "Spaces",
    value: "8",
    detail: "Product, ops, and design",
    icon: Layers3,
    color: "text-cyan-600 bg-cyan-100",
  },
];

const agendaItems = [
  {
    time: "09:30",
    title: "Sprint planning",
    tag: "Product",
    color: "bg-sky-500",
  },
  {
    time: "11:00",
    title: "AI workflow review",
    tag: "Automation",
    color: "bg-fuchsia-500",
  },
  {
    time: "14:15",
    title: "Whiteboard sync",
    tag: "Design",
    color: "bg-emerald-500",
  },
];

const recentNotes = [
  "Launch checklist updates",
  "Customer research takeaways",
  "Assistant prompt ideas",
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#fff7ed_0%,#f8fafc_48%,#ecfeff_100%)] text-stone-950">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="border-b border-orange-100 bg-white/80 shadow-sm backdrop-blur lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:border-b-0 lg:border-r">
          <div className="flex h-full flex-col">
            <div className="flex h-16 items-center justify-between px-4">
              <a href="#dashboard" className="flex min-w-0 items-center gap-2.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-stone-900 text-white shadow-sm shadow-orange-200">
                  <Sparkles className="size-4 text-amber-200" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-base font-semibold">Flowspace</span>
                  <span className="block truncate text-xs font-medium text-stone-500">
                    AI workspace
                  </span>
                </span>
              </a>
              <button
                className="grid size-9 place-items-center rounded-lg border border-orange-100 bg-white/70 text-stone-500 lg:hidden"
                type="button"
                aria-label="Open sidebar menu"
              >
                <PanelLeft className="size-4" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex gap-4 overflow-x-auto px-4 pb-4 lg:flex-1 lg:flex-col lg:gap-5 lg:overflow-visible lg:pb-6">
              {navGroups.map((group) => (
                <div key={group.label} className="min-w-max lg:min-w-0">
                  <p className="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-[0.16em] text-stone-400">
                    {group.label}
                  </p>
                  <div className="flex gap-1.5 lg:flex-col">
                    {group.items.map((item) => {
                      const Icon = item.icon;

                      return (
                        <a
                          key={item.label}
                          href={item.href}
                          className={`flex min-w-max items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium transition hover:bg-orange-50 lg:min-w-0 ${
                            item.active
                              ? "bg-stone-900 text-white shadow-sm shadow-orange-200 hover:bg-stone-800"
                              : "text-stone-600"
                          }`}
                        >
                          <span
                            className={`grid size-7 shrink-0 place-items-center rounded-md ${
                              item.active ? "bg-white/10 text-cyan-300" : item.color
                            }`}
                          >
                            <Icon className="size-3.5" aria-hidden="true" />
                          </span>
                          <span className="truncate">{item.label}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>

            <div className="hidden border-t border-orange-100 p-3 lg:block">
              <div className="rounded-lg bg-stone-900 p-3 text-white shadow-sm shadow-orange-200">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <Sparkles className="size-3.5 text-amber-200" aria-hidden="true" />
                  AI credits
                </div>
                <p className="mt-2 text-xs leading-5 text-stone-300">
                  72% of this month&apos;s assistant capacity remains.
                </p>
              </div>
            </div>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-10 border-b border-orange-100 bg-white/75 backdrop-blur">
            <div className="flex min-h-20 flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between lg:px-8">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-sm font-medium text-stone-500">
                  <span>Personal workspace</span>
                  <ChevronDown className="size-4" aria-hidden="true" />
                </div>
                <h1 className="mt-1 truncate text-2xl font-semibold text-stone-950">
                  Dashboard
                </h1>
              </div>

              <div className="flex min-w-0 items-center gap-2 sm:justify-end">
                <label className="relative hidden w-full max-w-xs sm:block">
                  <span className="sr-only">Search workspace</span>
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-stone-400"
                    aria-hidden="true"
                  />
                  <input
                    className="h-10 w-full rounded-lg border border-orange-100 bg-white/80 pl-9 pr-3 text-sm outline-none transition placeholder:text-stone-400 focus:border-amber-300 focus:bg-white focus:ring-4 focus:ring-amber-100"
                    placeholder="Search workspace"
                    type="search"
                  />
                </label>
                <button
                  className="grid size-10 shrink-0 place-items-center rounded-lg border border-orange-100 bg-white/80 text-stone-600 shadow-sm transition hover:bg-orange-50"
                  type="button"
                  aria-label="Notifications"
                >
                  <Bell className="size-4" aria-hidden="true" />
                </button>
                <button
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-stone-900 px-3 text-sm font-semibold text-white shadow-sm shadow-orange-200 transition hover:bg-stone-800"
                  type="button"
                >
                  <Plus className="size-4" aria-hidden="true" />
                  <span className="hidden sm:inline">New</span>
                </button>
              </div>
            </div>
          </header>

          <div className="flex-1 space-y-6 p-5 lg:p-8">
            <section className="grid gap-4 md:grid-cols-3">
              {metrics.map((metric) => {
                const Icon = metric.icon;

                return (
                  <article
                    key={metric.label}
                    className="rounded-lg border border-orange-100 bg-white/85 p-5 shadow-sm shadow-orange-100/70 backdrop-blur"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-stone-500">{metric.label}</p>
                        <p className="mt-2 text-3xl font-semibold">{metric.value}</p>
                      </div>
                      <span className={`grid size-10 place-items-center rounded-lg ${metric.color}`}>
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-stone-500">{metric.detail}</p>
                  </article>
                );
              })}
            </section>

            <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
              <article className="rounded-lg border border-orange-100 bg-white/85 p-5 shadow-sm shadow-orange-100/70 backdrop-blur">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-base font-semibold">Active projects</h2>
                    <p className="mt-1 text-sm text-stone-500">
                      Work moving across tasks, notes, and AI-assisted drafts.
                    </p>
                  </div>
                  <button
                    className="inline-flex h-9 items-center justify-center rounded-lg border border-orange-100 bg-white/70 px-3 text-sm font-medium text-stone-700 transition hover:bg-orange-50"
                    type="button"
                  >
                    View all
                  </button>
                </div>

                <div className="mt-5 grid gap-3 lg:grid-cols-3">
                  {[
                    ["Product launch", "8 tasks", "72%", "bg-sky-500"],
                    ["Research hub", "14 notes", "48%", "bg-emerald-500"],
                    ["Template builder", "5 drafts", "86%", "bg-fuchsia-500"],
                  ].map(([title, detail, progress, color]) => (
                    <div
                      key={title}
                      className="rounded-lg border border-orange-100 bg-orange-50/35 p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="truncate text-sm font-semibold">{title}</h3>
                        <span className={`size-2.5 shrink-0 rounded-full ${color}`} />
                      </div>
                      <p className="mt-2 text-sm text-stone-500">{detail}</p>
                      <div className="mt-4 h-2 rounded-full bg-white">
                        <div
                          className={`h-2 rounded-full ${color}`}
                          style={{ width: progress }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <aside className="space-y-6">
                <article className="rounded-lg border border-orange-100 bg-white/85 p-5 shadow-sm shadow-orange-100/70 backdrop-blur">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="size-5 text-emerald-500" aria-hidden="true" />
                    <h2 className="text-base font-semibold">Today</h2>
                  </div>
                  <div className="mt-4 space-y-4">
                    {agendaItems.map((item) => (
                      <div key={item.title} className="flex gap-3">
                        <div className="w-12 shrink-0 text-sm font-medium text-stone-500">
                          {item.time}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className={`size-2 rounded-full ${item.color}`} />
                            <p className="truncate text-sm font-semibold">{item.title}</p>
                          </div>
                          <p className="mt-1 text-xs font-medium text-stone-500">{item.tag}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="rounded-lg border border-orange-100 bg-white/85 p-5 shadow-sm shadow-orange-100/70 backdrop-blur">
                  <div className="flex items-center gap-2">
                    <FileText className="size-5 text-violet-500" aria-hidden="true" />
                    <h2 className="text-base font-semibold">Recent notes</h2>
                  </div>
                  <div className="mt-4 space-y-2">
                    {recentNotes.map((note) => (
                      <a
                        key={note}
                        href="#notes"
                        className="flex items-center gap-3 rounded-lg border border-orange-100 bg-white/65 px-3 py-2.5 text-sm font-medium text-stone-700 transition hover:bg-orange-50"
                      >
                        <MessageSquareText
                          className="size-4 shrink-0 text-sky-500"
                          aria-hidden="true"
                        />
                        <span className="truncate">{note}</span>
                      </a>
                    ))}
                  </div>
                </article>
              </aside>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
