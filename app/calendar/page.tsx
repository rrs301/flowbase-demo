"use client";

import { useMemo, useState } from "react";
import {
  Bell,
  Blocks,
  Bot,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  FileText,
  LayoutDashboard,
  Layers3,
  PanelLeft,
  PenTool,
  Plus,
  Search,
  Settings,
  Sparkles,
  StickyNote,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type ViewMode = "month" | "week";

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

type CalendarEvent = {
  id: string;
  date: string;
  start: string;
  end: string;
  title: string;
  space: string;
  color: string;
};

type CalendarDay = {
  date: Date;
  key: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  events: CalendarEvent[];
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
      },
      {
        label: "Calendar",
        href: "/calendar",
        icon: CalendarDays,
        color: "text-emerald-500 bg-emerald-500/10",
        active: true,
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

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const seededEvents: CalendarEvent[] = [
  {
    id: "planning",
    date: "2026-05-15",
    start: "09:30",
    end: "10:15",
    title: "Sprint planning",
    space: "Product",
    color: "bg-sky-500",
  },
  {
    id: "review",
    date: "2026-05-15",
    start: "11:00",
    end: "11:45",
    title: "AI workflow review",
    space: "Automation",
    color: "bg-fuchsia-500",
  },
  {
    id: "sync",
    date: "2026-05-15",
    start: "14:15",
    end: "15:00",
    title: "Whiteboard sync",
    space: "Design",
    color: "bg-emerald-500",
  },
  {
    id: "launch",
    date: "2026-05-18",
    start: "10:00",
    end: "11:00",
    title: "Launch checklist",
    space: "Ops",
    color: "bg-amber-500",
  },
  {
    id: "research",
    date: "2026-05-20",
    start: "13:00",
    end: "13:45",
    title: "Research synthesis",
    space: "Insights",
    color: "bg-cyan-500",
  },
  {
    id: "retro",
    date: "2026-05-22",
    start: "16:00",
    end: "16:45",
    title: "Weekly retro",
    space: "Team",
    color: "bg-rose-500",
  },
  {
    id: "templates",
    date: "2026-06-02",
    start: "12:30",
    end: "13:15",
    title: "Template builder QA",
    space: "AI",
    color: "bg-violet-500",
  },
];

const formatKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const isSameDate = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const startOfWeek = (date: Date) => {
  const weekStart = new Date(date);
  weekStart.setDate(date.getDate() - date.getDay());
  weekStart.setHours(0, 0, 0, 0);

  return weekStart;
};

const addDays = (date: Date, amount: number) => {
  const nextDate = new Date(date);
  nextDate.setDate(date.getDate() + amount);

  return nextDate;
};

const buildMonthDays = (
  visibleDate: Date,
  today: Date,
  eventsByDate: Map<string, CalendarEvent[]>,
) => {
  const firstOfMonth = new Date(visibleDate.getFullYear(), visibleDate.getMonth(), 1);
  const gridStart = startOfWeek(firstOfMonth);

  return Array.from({ length: 42 }, (_, index): CalendarDay => {
    const date = addDays(gridStart, index);
    const key = formatKey(date);

    return {
      date,
      key,
      dayNumber: date.getDate(),
      isCurrentMonth: date.getMonth() === visibleDate.getMonth(),
      isToday: isSameDate(date, today),
      events: eventsByDate.get(key) ?? [],
    };
  });
};

const buildWeekDays = (
  visibleDate: Date,
  today: Date,
  eventsByDate: Map<string, CalendarEvent[]>,
) => {
  const weekStart = startOfWeek(visibleDate);

  return Array.from({ length: 7 }, (_, index): CalendarDay => {
    const date = addDays(weekStart, index);
    const key = formatKey(date);

    return {
      date,
      key,
      dayNumber: date.getDate(),
      isCurrentMonth: true,
      isToday: isSameDate(date, today),
      events: eventsByDate.get(key) ?? [],
    };
  });
};

export default function CalendarPage() {
  const today = useMemo(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    return now;
  }, []);
  const [visibleDate, setVisibleDate] = useState(() => new Date(today));
  const [viewMode, setViewMode] = useState<ViewMode>("month");

  const eventsByDate = useMemo(() => {
    const grouped = new Map<string, CalendarEvent[]>();

    seededEvents.forEach((event) => {
      grouped.set(event.date, [...(grouped.get(event.date) ?? []), event]);
    });

    return grouped;
  }, []);

  const monthDays = useMemo(
    () => buildMonthDays(visibleDate, today, eventsByDate),
    [eventsByDate, today, visibleDate],
  );
  const weekDays = useMemo(
    () => buildWeekDays(visibleDate, today, eventsByDate),
    [eventsByDate, today, visibleDate],
  );
  const visibleEvents = (viewMode === "month" ? monthDays : weekDays)
    .flatMap((day) => day.events.map((event) => ({ ...event, dateLabel: day.date })))
    .sort((a, b) => `${a.date}${a.start}`.localeCompare(`${b.date}${b.start}`));

  const monthLabel = visibleDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const weekStart = weekDays[0].date;
  const weekEnd = weekDays[6].date;
  const rangeLabel =
    viewMode === "month"
      ? monthLabel
      : `${weekStart.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        })} - ${weekEnd.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}`;

  const moveBackward = () => {
    setVisibleDate((current) => {
      const nextDate = new Date(current);

      if (viewMode === "month") {
        nextDate.setMonth(current.getMonth() - 1);
      } else {
        nextDate.setDate(current.getDate() - 7);
      }

      return nextDate;
    });
  };

  const moveForward = () => {
    setVisibleDate((current) => {
      const nextDate = new Date(current);

      if (viewMode === "month") {
        nextDate.setMonth(current.getMonth() + 1);
      } else {
        nextDate.setDate(current.getDate() + 7);
      }

      return nextDate;
    });
  };

  const returnToCurrent = () => {
    setVisibleDate(new Date(today));
  };

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#fff7ed_0%,#f8fafc_48%,#ecfeff_100%)] text-stone-950">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="border-b border-orange-100 bg-white/80 shadow-sm backdrop-blur lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:border-b-0 lg:border-r">
          <div className="flex h-full flex-col">
            <div className="flex h-16 items-center justify-between px-4">
              <a href="/dashboard" className="flex min-w-0 items-center gap-2.5">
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
                  <Clock3 className="size-3.5 text-amber-200" aria-hidden="true" />
                  Focus load
                </div>
                <p className="mt-2 text-xs leading-5 text-stone-300">
                  5 scheduled focus blocks across this visible range.
                </p>
              </div>
            </div>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-10 border-b border-orange-100 bg-white/75 backdrop-blur">
            <div className="flex min-h-20 flex-col gap-4 px-5 py-4 xl:flex-row xl:items-center xl:justify-between lg:px-8">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-sm font-medium text-stone-500">
                  <span>Personal workspace</span>
                  <ChevronDown className="size-4" aria-hidden="true" />
                </div>
                <h1 className="mt-1 truncate text-2xl font-semibold text-stone-950">
                  Calendar
                </h1>
              </div>

              <div className="flex min-w-0 flex-wrap items-center gap-2 xl:justify-end">
                <label className="relative hidden w-full max-w-xs sm:block">
                  <span className="sr-only">Search calendar</span>
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-stone-400"
                    aria-hidden="true"
                  />
                  <input
                    className="h-10 w-full rounded-lg border border-orange-100 bg-white/80 pl-9 pr-3 text-sm outline-none transition placeholder:text-stone-400 focus:border-amber-300 focus:bg-white focus:ring-4 focus:ring-amber-100"
                    placeholder="Search calendar"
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
                  <span className="hidden sm:inline">New event</span>
                </button>
              </div>
            </div>
          </header>

          <div className="flex-1 space-y-6 p-5 lg:p-8">
            <section className="rounded-lg border border-orange-100 bg-white/85 p-4 shadow-sm shadow-orange-100/70 backdrop-blur">
              <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-stone-500">
                    {viewMode === "month" ? "Full month" : "Current week"}
                  </p>
                  <h2 className="mt-1 truncate text-xl font-semibold text-stone-950">
                    {rangeLabel}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex rounded-lg border border-orange-100 bg-orange-50/60 p-1">
                    {(["month", "week"] as ViewMode[]).map((mode) => (
                      <button
                        key={mode}
                        className={`h-8 rounded-md px-3 text-sm font-semibold capitalize transition ${
                          viewMode === mode
                            ? "bg-stone-900 text-white shadow-sm"
                            : "text-stone-600 hover:bg-white"
                        }`}
                        type="button"
                        onClick={() => setViewMode(mode)}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 rounded-lg border border-orange-100 bg-white/70 p-1">
                    <button
                      className="grid size-8 place-items-center rounded-md text-stone-600 transition hover:bg-orange-50"
                      type="button"
                      aria-label="Previous period"
                      onClick={moveBackward}
                    >
                      <ChevronLeft className="size-4" aria-hidden="true" />
                    </button>
                    <button
                      className="h-8 rounded-md px-3 text-sm font-semibold text-stone-700 transition hover:bg-orange-50"
                      type="button"
                      onClick={returnToCurrent}
                    >
                      Current
                    </button>
                    <button
                      className="grid size-8 place-items-center rounded-md text-stone-600 transition hover:bg-orange-50"
                      type="button"
                      aria-label="Next period"
                      onClick={moveForward}
                    >
                      <ChevronRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
              <article className="overflow-hidden rounded-lg border border-orange-100 bg-white/85 shadow-sm shadow-orange-100/70 backdrop-blur">
                {viewMode === "month" ? (
                  <>
                    <div className="grid grid-cols-7 border-b border-orange-100 bg-orange-50/45">
                      {weekdays.map((day) => (
                        <div
                          key={day}
                          className="px-2 py-3 text-center text-xs font-bold uppercase tracking-[0.14em] text-stone-500"
                        >
                          {day}
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7">
                      {monthDays.map((day) => (
                        <div
                          key={day.key}
                          className={`min-h-28 border-b border-r border-orange-100 p-2 last:border-r-0 sm:min-h-32 ${
                            day.isCurrentMonth ? "bg-white/70" : "bg-stone-50/60 text-stone-400"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`grid size-7 place-items-center rounded-md text-sm font-semibold ${
                                day.isToday
                                  ? "bg-stone-900 text-white"
                                  : day.isCurrentMonth
                                    ? "text-stone-700"
                                    : "text-stone-400"
                              }`}
                            >
                              {day.dayNumber}
                            </span>
                            {day.events.length > 0 ? (
                              <span className="text-xs font-semibold text-stone-400">
                                {day.events.length}
                              </span>
                            ) : null}
                          </div>
                          <div className="mt-2 space-y-1">
                            {day.events.slice(0, 2).map((event) => (
                              <div
                                key={event.id}
                                className="flex min-w-0 items-center gap-1.5 rounded-md bg-orange-50 px-2 py-1 text-xs font-medium text-stone-700"
                              >
                                <span className={`size-1.5 shrink-0 rounded-full ${event.color}`} />
                                <span className="truncate">{event.title}</span>
                              </div>
                            ))}
                            {day.events.length > 2 ? (
                              <p className="px-2 text-xs font-medium text-stone-400">
                                +{day.events.length - 2} more
                              </p>
                            ) : null}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="grid min-h-[520px] md:grid-cols-7">
                    {weekDays.map((day) => (
                      <div
                        key={day.key}
                        className="border-b border-orange-100 p-4 md:border-b-0 md:border-r md:last:border-r-0"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-[0.14em] text-stone-400">
                              {weekdays[day.date.getDay()]}
                            </p>
                            <p
                              className={`mt-2 grid size-10 place-items-center rounded-lg text-base font-semibold ${
                                day.isToday
                                  ? "bg-stone-900 text-white"
                                  : "bg-orange-50 text-stone-800"
                              }`}
                            >
                              {day.dayNumber}
                            </p>
                          </div>
                        </div>
                        <div className="mt-5 space-y-2">
                          {day.events.length > 0 ? (
                            day.events.map((event) => (
                              <div
                                key={event.id}
                                className="rounded-lg border border-orange-100 bg-orange-50/60 p-3"
                              >
                                <div className="flex items-center gap-2">
                                  <span className={`size-2 rounded-full ${event.color}`} />
                                  <p className="min-w-0 truncate text-sm font-semibold text-stone-900">
                                    {event.title}
                                  </p>
                                </div>
                                <p className="mt-2 text-xs font-medium text-stone-500">
                                  {event.start} - {event.end}
                                </p>
                                <p className="mt-1 text-xs font-medium text-stone-400">
                                  {event.space}
                                </p>
                              </div>
                            ))
                          ) : (
                            <div className="rounded-lg border border-dashed border-orange-100 bg-white/55 p-3 text-xs font-medium text-stone-400">
                              Open focus time
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </article>

              <aside className="space-y-6">
                <article className="rounded-lg border border-orange-100 bg-white/85 p-5 shadow-sm shadow-orange-100/70 backdrop-blur">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="size-5 text-emerald-500" aria-hidden="true" />
                    <h2 className="text-base font-semibold">
                      {viewMode === "month" ? "Visible events" : "This week"}
                    </h2>
                  </div>
                  <div className="mt-4 space-y-4">
                    {visibleEvents.length > 0 ? (
                      visibleEvents.map((event) => (
                        <div key={`${event.date}-${event.id}`} className="flex gap-3">
                          <div className="w-12 shrink-0 text-sm font-medium text-stone-500">
                            {event.start}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className={`size-2 rounded-full ${event.color}`} />
                              <p className="truncate text-sm font-semibold">{event.title}</p>
                            </div>
                            <p className="mt-1 text-xs font-medium text-stone-500">
                              {event.dateLabel.toLocaleDateString("en-US", {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                              })}{" "}
                              · {event.space}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-stone-500">
                        No scheduled events in this range.
                      </p>
                    )}
                  </div>
                </article>

                <article className="rounded-lg border border-orange-100 bg-white/85 p-5 shadow-sm shadow-orange-100/70 backdrop-blur">
                  <div className="flex items-center gap-2">
                    <FileText className="size-5 text-violet-500" aria-hidden="true" />
                    <h2 className="text-base font-semibold">Planning notes</h2>
                  </div>
                  <div className="mt-4 space-y-2">
                    {["Prep agenda before meetings", "Protect two focus blocks", "Review AI drafts Friday"].map(
                      (note) => (
                        <div
                          key={note}
                          className="rounded-lg border border-orange-100 bg-white/65 px-3 py-2.5 text-sm font-medium text-stone-700"
                        >
                          {note}
                        </div>
                      ),
                    )}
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
