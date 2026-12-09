"use client";

import Link from "next/link";
import { useState, useSyncExternalStore, type FormEvent } from "react";

type IconName =
  | "grid"
  | "check"
  | "users"
  | "chart"
  | "search"
  | "bell"
  | "arrow"
  | "clock"
  | "play"
  | "complete"
  | "plus"
  | "chevron"
  | "close"
  | "trash";

type Priority = "High" | "Medium" | "Low";
type TaskStatus = "Pending" | "In progress" | "Completed";
type StatusCountKey = "pending" | "inProgress" | "completed";

type TaskCounts = {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
};

type SavedDashboard = {
  tasks: Task[];
  team: TeamMember[];
  taskCounts: TaskCounts;
};

type TeamMember = {
  id: string;
  name: string;
  role: string;
  initials: string;
  avatar: string;
  count: number;
};

type Task = {
  id: string;
  name: string;
  category: string;
  employee: string;
  initials: string;
  avatar: string;
  due: string;
  priority: Priority;
  status: TaskStatus;
};

type NewTask = {
  name: string;
  category: string;
  due: string;
  priority: Priority;
  assignee: TeamMember;
};

const priorityOptions: Priority[] = ["High", "Medium", "Low"];
const taskStatusOptions: TaskStatus[] = ["Pending", "In progress", "Completed"];
const statusCountKeys: Record<TaskStatus, StatusCountKey> = {
  Pending: "pending",
  "In progress": "inProgress",
  Completed: "completed",
};
const dashboardStorageKey = "taskflow-dashboard-v1";

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    grid: (
      <>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
      </>
    ),
    check: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="m8 12 2.5 2.5L16 9" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    chart: (
      <>
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-5 5" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    arrow: <path d="M7 17 17 7M7 7h10v10" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    play: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m10 8 6 4-6 4z" />
      </>
    ),
    complete: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8.5 12 2.5 2.5 5-5" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    close: <path d="m18 6-12 12M6 6l12 12" />,
    trash: (
      <>
        <path d="M3 6h18" />
        <path d="M8 6V4h8v2m3 0-1 14H6L5 6" />
        <path d="M10 11v5m4-5v5" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}

const navigation = [
  { label: "Dashboard", icon: "grid" as const, href: "#dashboard" },
  { label: "Tasks", icon: "check" as const, href: "#recent-tasks" },
  { label: "Employees", icon: "users" as const, href: "#team" },
  { label: "Reports", icon: "chart" as const, href: "#overview" },
];

const initialTaskCounts: TaskCounts = {
  total: 24,
  pending: 8,
  inProgress: 6,
  completed: 10,
};

const initialTeam: TeamMember[] = [
  {
    id: "olivia-rhye",
    name: "Olivia Rhye",
    role: "Design",
    initials: "OR",
    avatar: "avatar-rose",
    count: 6,
  },
  {
    id: "phoenix-baker",
    name: "Phoenix Baker",
    role: "Product",
    initials: "PB",
    avatar: "avatar-blue",
    count: 5,
  },
  {
    id: "lana-steiner",
    name: "Lana Steiner",
    role: "Finance",
    initials: "LS",
    avatar: "avatar-amber",
    count: 4,
  },
  {
    id: "demi-wilkinson",
    name: "Demi Wilkinson",
    role: "Sales",
    initials: "DW",
    avatar: "avatar-violet",
    count: 3,
  },
  {
    id: "candice-wu",
    name: "Candice Wu",
    role: "Engineering",
    initials: "CW",
    avatar: "avatar-green",
    count: 2,
  },
];

const initialTasks: Task[] = [
  {
    id: "marketing-campaign",
    name: "Q4 marketing campaign",
    category: "Marketing",
    employee: "Olivia Rhye",
    initials: "OR",
    avatar: "avatar-rose",
    due: "Today, 4:00 PM",
    priority: "High",
    status: "In progress",
  },
  {
    id: "client-onboarding",
    name: "Update client onboarding flow",
    category: "Product",
    employee: "Phoenix Baker",
    initials: "PB",
    avatar: "avatar-blue",
    due: "Dec 05, 2026",
    priority: "Medium",
    status: "In progress",
  },
  {
    id: "november-expenses",
    name: "Review November expenses",
    category: "Finance",
    employee: "Lana Steiner",
    initials: "LS",
    avatar: "avatar-amber",
    due: "Dec 06, 2026",
    priority: "Low",
    status: "Pending",
  },
  {
    id: "product-demo",
    name: "Prepare product demo",
    category: "Sales",
    employee: "Demi Wilkinson",
    initials: "DW",
    avatar: "avatar-violet",
    due: "Dec 07, 2026",
    priority: "High",
    status: "Completed",
  },
  {
    id: "engineering-blog",
    name: "Publish engineering blog",
    category: "Engineering",
    employee: "Candice Wu",
    initials: "CW",
    avatar: "avatar-green",
    due: "Dec 09, 2026",
    priority: "Medium",
    status: "Pending",
  },
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isPriority(value: unknown): value is Priority {
  return value === "High" || value === "Medium" || value === "Low";
}

function isTaskStatus(value: unknown): value is TaskStatus {
  return (
    value === "Pending" ||
    value === "In progress" ||
    value === "Completed"
  );
}

function isStoredTask(value: unknown): value is Task {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.category === "string" &&
    typeof value.employee === "string" &&
    typeof value.initials === "string" &&
    typeof value.avatar === "string" &&
    typeof value.due === "string" &&
    isPriority(value.priority) &&
    isTaskStatus(value.status)
  );
}

function isStoredTeamMember(value: unknown): value is TeamMember {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.role === "string" &&
    typeof value.initials === "string" &&
    typeof value.avatar === "string" &&
    typeof value.count === "number" &&
    Number.isInteger(value.count) &&
    value.count >= 0
  );
}

function isStoredTaskCounts(value: unknown): value is TaskCounts {
  return (
    isRecord(value) &&
    typeof value.total === "number" &&
    Number.isInteger(value.total) &&
    value.total >= 0 &&
    typeof value.pending === "number" &&
    Number.isInteger(value.pending) &&
    value.pending >= 0 &&
    typeof value.inProgress === "number" &&
    Number.isInteger(value.inProgress) &&
    value.inProgress >= 0 &&
    typeof value.completed === "number" &&
    Number.isInteger(value.completed) &&
    value.completed >= 0
  );
}

function isSavedDashboard(value: unknown): value is SavedDashboard {
  return (
    isRecord(value) &&
    Array.isArray(value.tasks) &&
    value.tasks.every(isStoredTask) &&
    Array.isArray(value.team) &&
    value.team.every(isStoredTeamMember) &&
    isStoredTaskCounts(value.taskCounts)
  );
}

type DashboardSnapshot = {
  dashboard: SavedDashboard;
  notice: string;
};

const initialDashboard: SavedDashboard = {
  tasks: initialTasks,
  team: initialTeam,
  taskCounts: initialTaskCounts,
};
const defaultDashboardSnapshot = JSON.stringify({
  dashboard: initialDashboard,
  notice: "",
});
const unreadableDashboardSnapshot = JSON.stringify({
  dashboard: initialDashboard,
  notice: "Saved task data could not be read. Showing the sample dashboard instead.",
});
const dashboardSubscribers = new Set<() => void>();

function subscribeToDashboard(subscriber: () => void) {
  dashboardSubscribers.add(subscriber);
  window.addEventListener("storage", subscriber);

  return () => {
    dashboardSubscribers.delete(subscriber);
    window.removeEventListener("storage", subscriber);
  };
}

function getDashboardSnapshot() {
  try {
    const savedDashboard = window.localStorage.getItem(dashboardStorageKey);
    if (!savedDashboard) return defaultDashboardSnapshot;

    const parsed: unknown = JSON.parse(savedDashboard);
    if (!isSavedDashboard(parsed)) return unreadableDashboardSnapshot;

    return JSON.stringify({ dashboard: parsed, notice: "" });
  } catch {
    return unreadableDashboardSnapshot;
  }
}

function getServerDashboardSnapshot() {
  return defaultDashboardSnapshot;
}

function decodeDashboardSnapshot(snapshot: string): DashboardSnapshot {
  const parsed: unknown = JSON.parse(snapshot);
  if (
    isRecord(parsed) &&
    isSavedDashboard(parsed.dashboard) &&
    typeof parsed.notice === "string"
  ) {
    return { dashboard: parsed.dashboard, notice: parsed.notice };
  }
  return {
    dashboard: initialDashboard,
    notice: "Saved task data could not be read. Showing the sample dashboard instead.",
  };
}

function persistDashboard(dashboard: SavedDashboard) {
  try {
    window.localStorage.setItem(
      dashboardStorageKey,
      JSON.stringify(dashboard),
    );
    dashboardSubscribers.forEach((subscriber) => subscriber());
    return "";
  } catch {
    return "This browser could not save dashboard changes. They may be lost after a refresh.";
  }
}

function Sidebar({
  pendingTasks,
  completedTasks,
  totalTasks,
}: {
  pendingTasks: number;
  completedTasks: number;
  totalTasks: number;
}) {
  const completionPercent =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <aside className="flex w-full shrink-0 flex-col bg-[#14251f] text-white lg:sticky lg:top-0 lg:h-screen lg:w-[250px]">
      <a
        className="flex h-[76px] items-center gap-3 border-b border-white/10 px-6"
        href="#dashboard"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#b8ed80] text-[#183323]">
          <Icon name="check" className="h-[21px] w-[21px]" />
        </span>
        <span className="text-[16px] font-semibold tracking-tight">
          taskflow
        </span>
        <span className="ml-auto rounded-md border border-white/15 px-1.5 py-0.5 text-[10px] font-medium text-white/55">
          TEAM
        </span>
      </a>

      <div className="hidden px-5 pt-7 lg:block">
        <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
          Workspace
        </p>
      </div>
      <nav aria-label="Main navigation" className="flex gap-1 overflow-x-auto px-2 py-3 lg:flex-col lg:px-4 lg:py-3">
        {navigation.map((item, index) => (
          <a
            aria-current={index === 0 ? "page" : undefined}
            className={`flex min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-1 py-2.5 text-[10px] font-medium transition-colors lg:flex-none lg:justify-start lg:gap-3 lg:px-3 lg:text-[13px] ${
              index === 0
                ? "bg-white/10 text-white"
                : "text-white/60 hover:bg-white/[0.06] hover:text-white"
            }`}
            href={item.href}
            key={item.label}
          >
            <Icon name={item.icon} className="h-4 w-4 shrink-0 lg:h-[18px] lg:w-[18px]" />
            {item.label}
            {item.label === "Tasks" && (
              <span className="ml-auto hidden rounded-md bg-white/10 px-2 py-0.5 text-[10px] text-white/70 lg:inline-block">
                {pendingTasks}
              </span>
            )}
          </a>
        ))}
      </nav>

      <div className="mt-auto hidden px-4 pb-5 lg:block">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-white/80">
              Team progress
            </span>
            <span className="text-xs font-semibold text-[#b8ed80]">
              {completionPercent}%
            </span>
          </div>
          <div
            aria-label={`Team progress: ${completionPercent}%`}
            className="h-1.5 overflow-hidden rounded-full bg-white/10"
            role="progressbar"
            aria-valuenow={completionPercent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-[#b8ed80]"
              style={{ width: `${completionPercent}%` }}
            />
          </div>
          <p className="mt-2.5 text-[11px] leading-5 text-white/45">
            {completedTasks} of {totalTasks} tasks completed this month
          </p>
        </div>
        <div className="mt-4 flex items-center gap-3 border-t border-white/10 pt-4">
          <div className="avatar avatar-green">SA</div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-white/90">
              Sathya
            </p>
            <p className="truncate text-[11px] text-white/45">
              Workspace admin
            </p>
          </div>
          <Icon name="chevron" className="h-4 w-4 rotate-90 text-white/40" />
        </div>
      </div>
    </aside>
  );
}

function StatCard({
  label,
  value,
  detail,
  icon,
  tone,
  trend,
}: {
  label: string;
  value: string;
  detail: string;
  icon: IconName;
  tone: "blue" | "amber" | "violet" | "green";
  trend: string;
}) {
  return (
    <article className="rounded-xl border border-[#e9edf2] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.03)]">
      <div className="flex items-start justify-between">
        <p className="text-[13px] font-medium text-[#667085]">{label}</p>
        <span className={`stat-icon stat-icon-${tone}`}>
          <Icon name={icon} className="h-[18px] w-[18px]" />
        </span>
      </div>
      <div className="mt-3 flex items-end justify-between gap-2">
        <p className="text-[30px] font-semibold leading-none tracking-[-0.04em] text-[#182230]">
          {value}
        </p>
        <span className={`stat-trend stat-trend-${tone}`}>{trend}</span>
      </div>
      <p className="mt-3 text-[11px] text-[#98a2b3]">{detail}</p>
    </article>
  );
}

function StatusBadge({
  status,
  onChange,
}: {
  status: TaskStatus;
  onChange: (status: TaskStatus) => void;
}) {
  const styles: Record<TaskStatus, string> = {
    "In progress": "status-progress",
    Pending: "status-pending",
    Completed: "status-completed",
  };

  return (
    <span className={`status-badge relative ${styles[status]}`}>
      <span className="absolute left-2 h-1.5 w-1.5 rounded-full bg-current" />
      <select
        aria-label={`Change status from ${status}`}
        className="cursor-pointer appearance-none bg-transparent pl-3 pr-1 outline-none"
        onChange={(event) => {
          if (isTaskStatus(event.currentTarget.value)) {
            onChange(event.currentTarget.value);
          }
        }}
        value={status}
      >
        {taskStatusOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <Icon
        className="pointer-events-none absolute right-1 h-3 w-3 rotate-90"
        name="chevron"
      />
    </span>
  );
}

function RecentTasksTable({
  tasks,
  totalTasks,
  statusFilter,
  onStatusFilterChange,
  onStatusChange,
  onDelete,
}: {
  tasks: Task[];
  totalTasks: number;
  statusFilter: TaskStatus | "All";
  onStatusFilterChange: (status: TaskStatus | "All") => void;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
  onDelete: (task: Task) => void;
}) {
  return (
    <section
      aria-labelledby="recent-tasks-heading"
      className="overflow-hidden rounded-xl border border-[#e9edf2] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
      id="recent-tasks"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eaecf0] px-5 py-4 sm:px-6">
        <div>
          <h2
            className="text-[15px] font-semibold tracking-[-0.02em] text-[#182230]"
            id="recent-tasks-heading"
          >
            Recent tasks
          </h2>
          <p className="mt-1 text-xs text-[#98a2b3]">
            Keep an eye on what your team is working on
          </p>
        </div>
        <div className="flex items-center gap-3">
          <label className="sr-only" htmlFor="task-status-filter">
            Filter tasks by status
          </label>
          <select
            className="h-8 rounded-md border border-[#eaecf0] bg-white px-2 text-[11px] text-[#667085] outline-none focus:border-[#9ac58b]"
            id="task-status-filter"
            onChange={(event) => {
              const value = event.currentTarget.value;
              if (value === "All" || isTaskStatus(value)) {
                onStatusFilterChange(value);
              }
            }}
            value={statusFilter}
          >
            <option value="All">All statuses</option>
            {taskStatusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <span className="text-xs font-medium text-[#667085]">
            All tasks
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[740px] border-collapse text-left">
          <thead>
            <tr className="bg-[#f9fafb] text-[10px] font-semibold uppercase tracking-[0.09em] text-[#98a2b3]">
              <th className="px-6 py-3 font-semibold">Task name</th>
              <th className="px-4 py-3 font-semibold">Assigned to</th>
              <th className="px-4 py-3 font-semibold">Due date</th>
              <th className="px-4 py-3 font-semibold">Priority</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">
                <span className="sr-only">Delete task</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f0f2f5]">
            {tasks.length === 0 ? (
              <tr>
                <td
                  className="px-6 py-10 text-center text-xs text-[#98a2b3]"
                  colSpan={6}
                >
                  No tasks match your search and status filter.
                </td>
              </tr>
            ) : (
              tasks.map((task) => (
                <tr className="transition-colors hover:bg-[#fbfcfd]" key={task.id}>
                <td className="px-6 py-[15px]">
                  <p className="whitespace-nowrap text-[12px] font-medium text-[#344054]">
                    {task.name}
                  </p>
                  <p className="mt-1 text-[10px] text-[#98a2b3]">
                    {task.category}
                  </p>
                </td>
                <td className="px-4 py-[15px]">
                  <div className="flex items-center gap-2.5 whitespace-nowrap">
                    <div className={`avatar ${task.avatar}`}>{task.initials}</div>
                    <span className="text-[11px] font-medium text-[#475467]">
                      {task.employee}
                    </span>
                  </div>
                </td>
                <td className="whitespace-nowrap px-4 py-[15px] text-[11px] text-[#667085]">
                  {task.due}
                </td>
                <td className="px-4 py-[15px]">
                  <span className={`priority priority-${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                </td>
                <td className="px-4 py-[15px]">
                  <StatusBadge
                    onChange={(status) => onStatusChange(task.id, status)}
                    status={task.status}
                  />
                </td>
                <td className="px-4 py-[15px]">
                  <button
                    aria-label={`Delete ${task.name}`}
                    className="rounded-md p-1 text-[#98a2b3] transition-colors hover:bg-[#fff3f1] hover:text-[#c4443b]"
                    onClick={() => onDelete(task)}
                    type="button"
                  >
                    <Icon name="trash" className="h-4 w-4" />
                  </button>
                </td>
              </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-[#eaecf0] px-5 py-3.5 sm:px-6">
        <p className="text-[11px] text-[#98a2b3]">
          Showing{" "}
          <span className="font-medium text-[#667085]">{tasks.length}</span> of{" "}
          <span className="font-medium text-[#667085]">{totalTasks}</span> tasks
        </p>
        <div className="flex gap-2">
          <button
            className="rounded-md border border-[#eaecf0] px-2.5 py-1.5 text-[10px] font-medium text-[#98a2b3]"
            disabled
            type="button"
          >
            Previous
          </button>
          <button
            className="rounded-md border border-[#eaecf0] px-2.5 py-1.5 text-[10px] font-medium text-[#667085] transition-colors hover:bg-[#f9fafb]"
            type="button"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}

function TeamOverview({ team }: { team: TeamMember[] }) {
  return (
    <section
      aria-labelledby="team-heading"
      className="rounded-xl border border-[#e9edf2] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
      id="team"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-[15px] font-semibold tracking-[-0.02em] text-[#182230]" id="team-heading">
            Team workload
          </h2>
          <p className="mt-1 text-xs text-[#98a2b3]">Tasks by assignee</p>
        </div>
        <button
          aria-label="View all team members"
          className="rounded-md p-1 text-[#98a2b3] hover:bg-[#f2f4f7]"
          type="button"
        >
          <Icon name="chevron" className="h-4 w-4" />
        </button>
      </div>
      <ul className="divide-y divide-[#f0f2f5]">
        {team.map((member) => (
          <li className="flex items-center gap-3 py-3 first:pt-1 last:pb-0" key={member.id}>
            <div className={`avatar ${member.avatar}`}>{member.initials}</div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-medium text-[#344054]">
                {member.name}
              </p>
              <p className="mt-0.5 text-[10px] text-[#98a2b3]">{member.role}</p>
            </div>
            <span className="rounded-full bg-[#f2f4f7] px-2 py-1 text-[10px] font-medium text-[#667085]">
              {member.count} tasks
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CreateTaskDialog({
  team,
  onClose,
  onCreate,
}: {
  team: TeamMember[];
  onClose: () => void;
  onCreate: (task: NewTask) => void;
}) {
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const category = String(formData.get("category") ?? "").trim();
    const due = String(formData.get("due") ?? "");
    const assigneeId = String(formData.get("assignee") ?? "");
    const priority = priorityOptions.find(
      (option) => option === formData.get("priority"),
    );
    const assignee = team.find((member) => member.id === assigneeId);

    if (!name || !due || !assignee || !priority) {
      setError("Enter a task name, due date, priority, and assignee.");
      return;
    }

    onCreate({
      name,
      category: category || "General",
      due,
      priority,
      assignee,
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#101828]/45 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
    >
      <section
        aria-labelledby="create-task-title"
        aria-modal="true"
        className="my-auto w-full max-w-[500px] rounded-2xl bg-white p-5 shadow-2xl sm:p-7"
        role="dialog"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2
              className="text-lg font-semibold tracking-tight text-[#182230]"
              id="create-task-title"
            >
              Create a task
            </h2>
            <p className="mt-1 text-xs text-[#7b8797]">
              Add the details and choose who will own this task.
            </p>
          </div>
          <button
            aria-label="Close create task form"
            className="rounded-lg p-1.5 text-[#98a2b3] transition-colors hover:bg-[#f2f4f7] hover:text-[#475467]"
            onClick={onClose}
            type="button"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              className="mb-1.5 block text-xs font-medium text-[#344054]"
              htmlFor="task-name"
            >
              Task name <span className="text-[#d94c43]">*</span>
            </label>
            <input
              autoFocus
              className="h-10 w-full rounded-lg border border-[#dfe3e8] px-3 text-sm text-[#344054] outline-none transition focus:border-[#80a878] focus:ring-4 focus:ring-[#e7f1e4]"
              id="task-name"
              maxLength={100}
              name="name"
              placeholder="e.g. Prepare quarterly report"
              required
            />
          </div>

          <div>
            <label
              className="mb-1.5 block text-xs font-medium text-[#344054]"
              htmlFor="task-category"
            >
              Project or category
            </label>
            <input
              className="h-10 w-full rounded-lg border border-[#dfe3e8] px-3 text-sm text-[#344054] outline-none transition focus:border-[#80a878] focus:ring-4 focus:ring-[#e7f1e4]"
              id="task-category"
              maxLength={40}
              name="category"
              placeholder="e.g. Marketing"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                className="mb-1.5 block text-xs font-medium text-[#344054]"
                htmlFor="task-assignee"
              >
                Assign to <span className="text-[#d94c43]">*</span>
              </label>
              <select
                className="h-10 w-full rounded-lg border border-[#dfe3e8] bg-white px-3 text-sm text-[#344054] outline-none transition focus:border-[#80a878] focus:ring-4 focus:ring-[#e7f1e4]"
                defaultValue=""
                id="task-assignee"
                name="assignee"
                required
              >
                <option disabled value="">
                  Choose an employee
                </option>
                {team.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                className="mb-1.5 block text-xs font-medium text-[#344054]"
                htmlFor="task-due"
              >
                Due date <span className="text-[#d94c43]">*</span>
              </label>
              <input
                className="h-10 w-full rounded-lg border border-[#dfe3e8] bg-white px-3 text-sm text-[#344054] outline-none transition focus:border-[#80a878] focus:ring-4 focus:ring-[#e7f1e4]"
                id="task-due"
                name="due"
                required
                type="date"
              />
            </div>
          </div>

          <div>
            <label
              className="mb-1.5 block text-xs font-medium text-[#344054]"
              htmlFor="task-priority"
            >
              Priority <span className="text-[#d94c43]">*</span>
            </label>
            <select
              className="h-10 w-full rounded-lg border border-[#dfe3e8] bg-white px-3 text-sm text-[#344054] outline-none transition focus:border-[#80a878] focus:ring-4 focus:ring-[#e7f1e4]"
              defaultValue="Medium"
              id="task-priority"
              name="priority"
              required
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>

          {error && (
            <p
              aria-live="polite"
              className="rounded-lg bg-[#fff3f1] px-3 py-2 text-xs text-[#b63d35]"
              role="alert"
            >
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 border-t border-[#eaecf0] pt-4">
            <button
              className="rounded-lg border border-[#dfe3e8] px-4 py-2.5 text-xs font-semibold text-[#475467] transition-colors hover:bg-[#f9fafb]"
              onClick={onClose}
              type="button"
            >
              Cancel
            </button>
            <button
              className="rounded-lg bg-[#315d3b] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#254b2f]"
              type="submit"
            >
              Create task
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export function Dashboard() {
  const savedSnapshot = useSyncExternalStore(
    subscribeToDashboard,
    getDashboardSnapshot,
    getServerDashboardSnapshot,
  );
  const { dashboard, notice: storageReadNotice } =
    decodeDashboardSnapshot(savedSnapshot);
  const { tasks, team, taskCounts } = dashboard;
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);
  const [storageWriteNotice, setStorageWriteNotice] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "All">("All");
  const storageNotice = storageWriteNotice || storageReadNotice;

  const stats = [
    {
      label: "Total tasks",
      value: String(taskCounts.total),
      detail: "12% more than last month",
      icon: "check" as const,
      tone: "blue" as const,
      trend: "+12%",
    },
    {
      label: "Pending tasks",
      value: String(taskCounts.pending).padStart(2, "0"),
      detail: "3 due in the next 2 days",
      icon: "clock" as const,
      tone: "amber" as const,
      trend: "Needs attention",
    },
    {
      label: "In progress",
      value: String(taskCounts.inProgress).padStart(2, "0"),
      detail: "Across 4 team members",
      icon: "play" as const,
      tone: "violet" as const,
      trend: "On track",
    },
    {
      label: "Completed",
      value: String(taskCounts.completed).padStart(2, "0"),
      detail: "4 completed this week",
      icon: "complete" as const,
      tone: "green" as const,
      trend: "+8%",
    },
  ];

  function handleCreateTask(newTask: NewTask) {
    const task: Task = {
      id: crypto.randomUUID(),
      name: newTask.name,
      category: newTask.category,
      employee: newTask.assignee.name,
      initials: newTask.assignee.initials,
      avatar: newTask.assignee.avatar,
      due: new Date(`${newTask.due}T12:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      priority: newTask.priority,
      status: "Pending",
    };
    const nextDashboard: SavedDashboard = {
      tasks: [task, ...tasks],
      team: team.map((member) =>
        member.id === newTask.assignee.id
          ? { ...member, count: member.count + 1 }
          : member,
      ),
      taskCounts: {
        ...taskCounts,
        total: taskCounts.total + 1,
        pending: taskCounts.pending + 1,
      },
    };

    if (!persistDashboard(nextDashboard)) {
      setStorageWriteNotice("");
      setIsCreateTaskOpen(false);
    } else {
      setStorageWriteNotice(
        "This browser could not save dashboard changes. The task was not created.",
      );
    }
  }

  function handleStatusChange(taskId: string, status: TaskStatus) {
    const task = tasks.find((currentTask) => currentTask.id === taskId);
    if (!task || task.status === status) return;

    const nextCounts = { ...taskCounts };
    const previousKey = statusCountKeys[task.status];
    const nextKey = statusCountKeys[status];
    nextCounts[previousKey] = Math.max(0, nextCounts[previousKey] - 1);
    nextCounts[nextKey] += 1;

    const error = persistDashboard({
      ...dashboard,
      tasks: tasks.map((currentTask) =>
        currentTask.id === taskId ? { ...currentTask, status } : currentTask,
      ),
      taskCounts: nextCounts,
    });
    setStorageWriteNotice(error);
  }

  function handleDeleteTask(task: Task) {
    if (!window.confirm(`Delete "${task.name}"? This cannot be undone.`)) return;

    const nextCounts = { ...taskCounts };
    nextCounts.total = Math.max(0, nextCounts.total - 1);
    const statusKey = statusCountKeys[task.status];
    nextCounts[statusKey] = Math.max(0, nextCounts[statusKey] - 1);

    const error = persistDashboard({
      tasks: tasks.filter((currentTask) => currentTask.id !== task.id),
      team: team.map((member) =>
        member.name === task.employee
          ? { ...member, count: Math.max(0, member.count - 1) }
          : member,
      ),
      taskCounts: nextCounts,
    });
    setStorageWriteNotice(error);
  }

  const filteredTasks = tasks.filter((task) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      [task.name, task.category, task.employee, task.priority, task.status].some(
        (value) => value.toLowerCase().includes(query),
      );
    return matchesQuery && (statusFilter === "All" || task.status === statusFilter);
  });

  return (
    <div className="min-h-screen bg-[#f6f8fa] text-[#182230] lg:flex">
      <Sidebar
        completedTasks={taskCounts.completed}
        pendingTasks={taskCounts.pending}
        totalTasks={taskCounts.total}
      />
      <main className="min-w-0 flex-1" id="dashboard">
        <header className="flex h-[68px] items-center justify-between border-b border-[#e9edf2] bg-white px-5 sm:px-8 lg:px-10">
          <div className="relative hidden w-[280px] sm:block">
            <Icon
              name="search"
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98a2b3]"
            />
            <input
              aria-label="Search tasks"
              className="h-9 w-full rounded-lg border border-[#eaecf0] bg-[#fcfcfd] pl-9 pr-3 text-xs text-[#344054] outline-none placeholder:text-[#98a2b3] focus:border-[#9ac58b] focus:ring-2 focus:ring-[#e5f1df]"
              onChange={(event) => setSearchQuery(event.currentTarget.value)}
              placeholder="Search tasks..."
              type="search"
              value={searchQuery}
            />
          </div>
          <div className="ml-auto flex items-center gap-4">
            <span className="hidden text-[11px] text-[#98a2b3] sm:block">
              Thursday, December 3, 2026
            </span>
            <button
              aria-label="Notifications"
              className="relative rounded-lg p-2 text-[#667085] transition-colors hover:bg-[#f2f4f7]"
              type="button"
            >
              <Icon name="bell" className="h-[18px] w-[18px]" />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full border border-white bg-[#ee6a5e]" />
            </button>
            <Link
              className="rounded-lg border border-[#dfe3e8] px-3 py-2 text-xs font-semibold text-[#315d3b] transition-colors hover:bg-[#f6faf4]"
              href="/login"
            >
              Sign in
            </Link>
            <div className="avatar avatar-green h-8 w-8">SA</div>
          </div>
        </header>

        <div className="mx-auto max-w-[1440px] px-5 py-7 sm:px-8 sm:py-9 lg:px-10">
          {storageNotice && (
            <p
              aria-live="polite"
              className="mb-5 rounded-lg border border-[#f2d89b] bg-[#fff9eb] px-4 py-3 text-xs text-[#7c5a14]"
              role="status"
            >
              {storageNotice}
            </p>
          )}
          <section
            aria-labelledby="welcome-heading"
            className="mb-7 flex flex-wrap items-end justify-between gap-4"
            id="overview"
          >
            <div>
              <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#91a08e]">
                Thursday, December 3, 2026
              </p>
              <h1
                className="text-[25px] font-semibold tracking-[-0.04em] text-[#182230] sm:text-[29px]"
                id="welcome-heading"
              >
                Good morning, Sathya <span aria-hidden="true">☀️</span>
              </h1>
              <p className="mt-1.5 text-[13px] text-[#7b8797]">
                Here&apos;s what&apos;s happening with your team today.
              </p>
            </div>
            <button
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#315d3b] px-3.5 text-[11px] font-semibold text-white shadow-sm transition-colors hover:bg-[#254b2f]"
              onClick={() => setIsCreateTaskOpen(true)}
              type="button"
            >
              <Icon name="plus" className="h-4 w-4" />
              Create task
            </button>
          </section>

          <section
            aria-label="Task statistics"
            className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4"
          >
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </section>

          <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_290px]">
            <RecentTasksTable
              onDelete={handleDeleteTask}
              onStatusChange={handleStatusChange}
              onStatusFilterChange={setStatusFilter}
              statusFilter={statusFilter}
              tasks={filteredTasks}
              totalTasks={taskCounts.total}
            />
            <TeamOverview team={team} />
          </div>

          <footer className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-[#e9edf2] py-4 text-[10px] text-[#98a2b3]">
            <span>© 2026 Taskflow. Built for teams that get things done.</span>
            <a className="font-medium text-[#7b8797] hover:text-[#315d3b]" href="#overview">
              Help &amp; support
            </a>
          </footer>
        </div>
      </main>
      {isCreateTaskOpen && (
        <CreateTaskDialog
          onClose={() => setIsCreateTaskOpen(false)}
          onCreate={handleCreateTask}
          team={team}
        />
      )}
    </div>
  );
}
