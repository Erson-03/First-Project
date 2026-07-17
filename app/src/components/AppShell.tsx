import {
  useState,
  type ComponentType,
} from "react";
import {
  NavLink,
  Outlet,
  useLocation,
} from "react-router";
import {
  LayoutDashboard,
  Landmark,
  BadgeDollarSign,
  Archive,
  Users,
  Search,
  Bell,
  ChevronDown,
  X,
  BookOpen,
  User,
  Settings,
  LogOut,
  CheckCircle2,
  Database,
  Wifi,
  ShieldCheck,
  PlusCircle,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
} from "framer-motion";

import { useWorkspace } from "../state/workspace";
import {
  avatarPalette,
  initialsOf,
} from "../data/mock";

import LoanDetailsSheet from "./LoanDetailsSheet";
import LoanNotesSheet from "./LoanNotesSheet";
import LoanFilesSheet from "./LoanFilesSheet";

interface NavigationItem {
  to: string;
  label: string;
  icon: ComponentType<{
    className?: string;
  }>;
  end?: boolean;
}

const LOAN_NAVIGATION: NavigationItem[] = [
  {
    to: "/",
    label: "Dashboard",
    icon: LayoutDashboard,
    end: true,
  },
  {
    to: "/active",
    label: "Active Loans",
    icon: Landmark,
  },
  {
    to: "/funded",
    label: "Funded Loans",
    icon: BadgeDollarSign,
  },
  {
    to: "/archived",
    label: "Archived Loans",
    icon: Archive,
  },
  {
    to: "/loans/new",
    label: "Add Loan",
    icon: PlusCircle,
  },
];

const OTHER_NAVIGATION: NavigationItem[] = [
  {
    to: "/users",
    label: "User Management",
    icon: Users,
  },
];

const TITLES: Record<
  string,
  {
    title: string;
    sub: string;
  }
> = {
  "/": {
    title: "Pipeline Overview",
    sub: "Real-time snapshot of every active loan in the pipeline.",
  },

  "/active": {
    title: "Active Loans",
    sub: "Loans currently moving through the pipeline.",
  },

  "/funded": {
    title: "Loans & Commissions",
    sub: "Funded loans, compensation status and payouts.",
  },

  "/archived": {
    title: "Archived Loans",
    sub: "Historical record of completed files.",
  },

  "/loans/new": {
    title: "Add New Loan",
    sub: "Create a new loan record and save it to the database.",
  },

  "/users": {
    title: "User Management",
    sub: "Invite, manage and deactivate team members.",
  },

  "/knowledge-base": {
    title: "Knowledge Base",
    sub: "Guides and answers for common tasks.",
  },
};

function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-rose-500 to-rose-800 shadow-lg shadow-rose-950/40 ring-1 ring-white/20">
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 text-amber-300"
          fill="currentColor"
        >
          <path d="M12 2l2.1 4.9 5.3.4-4 3.5 1.2 5.2L12 13.6 7.4 16l1.2-5.2-4-3.5 5.3-.4L12 2z" />
        </svg>

        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-[#30060f]" />
      </div>

      <div className="leading-tight">
        <p className="font-display text-[15px] font-extrabold tracking-wide text-white">
          PATRIOT PACIFIC
        </p>

        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-rose-200/70">
          Financial Corp
        </p>
      </div>
    </div>
  );
}

function SidebarNavigationLink({
  item,
  layoutId,
}: {
  item: NavigationItem;
  layoutId: string;
}) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.to}
      end={item.end}
      className={({ isActive }) =>
        `group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
          isActive
            ? "bg-white/10 text-white ring-1 ring-white/10"
            : "text-rose-100/60 hover:bg-white/5 hover:text-white"
        }`
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <motion.span
              layoutId={layoutId}
              className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-amber-400"
            />
          )}

          <Icon className="h-[17px] w-[17px]" />

          <span>{item.label}</span>

          {item.label === "Funded Loans" && (
            <span className="ml-auto rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] font-bold text-amber-300 ring-1 ring-amber-400/30">
              539
            </span>
          )}
        </>
      )}
    </NavLink>
  );
}

export default function AppShell() {
  const {
    toasts,
    dismissToast,
    pushToast,
  } = useWorkspace();

  const location = useLocation();

  const [workspaceOpen, setWorkspaceOpen] =
    useState(true);

  const [showProfile, setShowProfile] =
    useState(false);

  const [
    showNotifications,
    setShowNotifications,
  ] = useState(false);

  const [showStatus, setShowStatus] =
    useState(false);

  const [
    notifications,
    setNotifications,
  ] = useState([
    {
      id: 1,
      text: "Loan 16314513 was funded",
      read: false,
    },
    {
      id: 2,
      text: "Payroll processing completed",
      read: false,
    },
    {
      id: 3,
      text: "A new user was invited",
      read: false,
    },
    {
      id: 4,
      text: "Commission report is ready",
      read: true,
    },
  ]);

  const unreadCount =
    notifications.filter(
      (notification) =>
        !notification.read,
    ).length;

  const isEditPage =
    location.pathname.startsWith(
      "/loans/",
    ) &&
    location.pathname.endsWith(
      "/edit",
    );

  const meta = isEditPage
    ? {
        title: "Edit Loan",
        sub: "Update loan information and save the changes to the database.",
      }
    : TITLES[location.pathname] ??
      TITLES["/"];

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <aside className="sidebar-gradient hidden w-64 shrink-0 flex-col border-r border-white/5 md:flex">
        <div className="px-5 pb-6 pt-6">
          <BrandMark />
        </div>

        {/* Workspace dropdown */}
        <div className="mx-5 mb-2 overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10">
          <div className="px-3.5 pb-2 pt-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-rose-200/60">
              Workspace
            </p>

            <button
              type="button"
              onClick={() =>
                setWorkspaceOpen(
                  (current) => !current,
                )
              }
              aria-expanded={
                workspaceOpen
              }
              className="mt-1 flex w-full items-center justify-between rounded-lg py-1 text-left text-sm font-semibold text-white transition hover:text-rose-100"
            >
              <span>
                Loans and Commissions
              </span>

              <motion.span
                animate={{
                  rotate: workspaceOpen
                    ? 180
                    : 0,
                }}
                transition={{
                  duration: 0.2,
                }}
              >
                <ChevronDown className="h-4 w-4 text-rose-200/60" />
              </motion.span>
            </button>
          </div>

          <AnimatePresence
            initial={false}
          >
            {workspaceOpen && (
              <motion.div
                initial={{
                  height: 0,
                  opacity: 0,
                }}
                animate={{
                  height: "auto",
                  opacity: 1,
                }}
                exit={{
                  height: 0,
                  opacity: 0,
                }}
                transition={{
                  duration: 0.2,
                }}
                className="overflow-hidden"
              >
                <nav className="space-y-1 border-t border-white/10 px-2 pb-2 pt-2">
                  {LOAN_NAVIGATION.map(
                    (item) => (
                      <SidebarNavigationLink
                        key={item.to}
                        item={item}
                        layoutId="workspace-navigation-active"
                      />
                    ),
                  )}
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Other navigation */}
        <nav className="flex-1 space-y-1 px-3 pt-2">
          {OTHER_NAVIGATION.map(
            (item) => (
              <SidebarNavigationLink
                key={item.to}
                item={item}
                layoutId="other-navigation-active"
              />
            ),
          )}
        </nav>

        {/* Knowledge base */}
        <div className="px-3 pb-3">
          <NavLink
            to="/knowledge-base"
            className={({
              isActive,
            }) =>
              `flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                isActive
                  ? "bg-white/10 text-white ring-1 ring-white/10"
                  : "text-rose-100/60 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <BookOpen className="h-[18px] w-[18px]" />

            Knowledge Base
          </NavLink>
        </div>

        {/* Profile */}
        <div className="relative border-t border-white/10 p-4">
          <button
            type="button"
            onClick={() =>
              setShowProfile(
                (current) =>
                  !current,
              )
            }
            className="flex w-full items-center gap-3 rounded-xl p-1 text-left transition hover:bg-white/5"
          >
            <div
              className={`grid h-9 w-9 place-items-center rounded-full text-xs font-bold ring-2 ring-amber-400/70 ${avatarPalette(
                "Jeffrey Manalo",
              )}`}
            >
              JM
            </div>

            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-sm font-semibold text-white">
                Jeffrey Manalo
              </p>

              <p className="text-[11px] text-emerald-400">
                ● Online — Admin
              </p>
            </div>

            <ChevronDown className="h-4 w-4 text-rose-100/60" />
          </button>

          {showProfile && (
            <div className="absolute bottom-[72px] left-3 right-3 z-50 overflow-hidden rounded-xl border border-white/10 bg-[#2a0713] p-1 shadow-2xl">
              <button
                type="button"
                onClick={() =>
                  pushToast(
                    "Profile opened for Jeffrey Manalo",
                  )
                }
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
              >
                <User className="h-4 w-4" />
                View Profile
              </button>

              <button
                type="button"
                onClick={() =>
                  pushToast(
                    "Account settings opened",
                  )
                }
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
              >
                <Settings className="h-4 w-4" />
                Account Settings
              </button>

              <button
                type="button"
                onClick={() =>
                  pushToast(
                    "Logout action is ready to connect to authentication",
                  )
                }
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-300 hover:bg-white/10"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="glass sticky top-0 z-30 flex h-16 shrink-0 items-center gap-4 border-b border-border px-6">
          <div className="min-w-0">
            <h1 className="font-display truncate text-lg font-bold text-foreground">
              {meta.title}
            </h1>
          </div>

          <div className="relative ml-auto hidden w-72 lg:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <input
              placeholder="Search borrower, LO, ID…"
              className="h-[38px] w-full rounded-full border border-input bg-white py-2 pl-9 pr-4 text-sm shadow-sm outline-none transition focus:border-rose-400 focus:ring-4 focus:ring-rose-500/10"
            />

            <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded border border-border bg-muted px-1.5 text-[10px] font-semibold text-muted-foreground">
              ⌘K
            </kbd>
          </div>

          {/* System status */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setShowStatus(
                  (current) =>
                    !current,
                )
              }
              className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200 transition hover:bg-emerald-100 sm:flex"
            >
              <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Live
            </button>

            {showStatus && (
              <div className="absolute right-0 top-11 z-50 w-64 rounded-2xl border border-border bg-white p-4 shadow-2xl">
                <p className="font-semibold text-foreground">
                  System Status
                </p>

                <div className="mt-3 space-y-2 text-sm">
                  <StatusRow
                    icon={Wifi}
                    label="Application server"
                  />

                  <StatusRow
                    icon={Database}
                    label="Database"
                  />

                  <StatusRow
                    icon={
                      ShieldCheck
                    }
                    label="Security services"
                  />
                </div>

                <p className="mt-3 text-xs text-muted-foreground">
                  All systems operational
                </p>
              </div>
            )}
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setShowNotifications(
                  (current) =>
                    !current,
                )
              }
              className="relative grid h-9 w-9 place-items-center rounded-full border border-border bg-white text-muted-foreground shadow-sm transition hover:text-foreground"
            >
              <Bell className="h-[18px] w-[18px]" />

              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-rose-600 px-1 text-[9px] font-bold text-white ring-2 ring-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-12 z-50 w-80 overflow-hidden rounded-2xl border border-border bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <div>
                    <p className="font-semibold">
                      Notifications
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {unreadCount} unread
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setNotifications(
                        (items) =>
                          items.map(
                            (
                              notification,
                            ) => ({
                              ...notification,
                              read: true,
                            }),
                          ),
                      )
                    }
                    className="text-xs font-semibold text-rose-700 hover:underline"
                  >
                    Mark all read
                  </button>
                </div>

                <div className="max-h-72 overflow-y-auto p-2">
                  {notifications.map(
                    (
                      notification,
                    ) => (
                      <button
                        type="button"
                        key={
                          notification.id
                        }
                        onClick={() =>
                          setNotifications(
                            (items) =>
                              items.map(
                                (
                                  item,
                                ) =>
                                  item.id ===
                                  notification.id
                                    ? {
                                        ...item,
                                        read: true,
                                      }
                                    : item,
                              ),
                          )
                        }
                        className={`flex w-full gap-3 rounded-xl px-3 py-3 text-left text-sm transition hover:bg-muted ${
                          notification.read
                            ? "text-muted-foreground"
                            : "bg-rose-50/60 font-medium text-foreground"
                        }`}
                      >
                        <span
                          className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                            notification.read
                              ? "bg-stone-300"
                              : "bg-rose-600"
                          }`}
                        />

                        {
                          notification.text
                        }
                      </button>
                    ),
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              setShowProfile(
                (current) =>
                  !current,
              )
            }
            className={`grid h-9 w-9 place-items-center rounded-full text-xs font-bold ring-2 ring-rose-200 transition hover:ring-rose-400 ${avatarPalette(
              "Jeffrey Manalo",
            )}`}
          >
            {initialsOf(
              "Jeffrey Manalo",
            )}
          </button>
        </header>

        {/* Page content */}
        <main className="hero-glow min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[1400px] px-6 pb-10 pt-6">
            <p className="mb-5 text-sm text-muted-foreground">
              {meta.sub}
            </p>

            <Outlet />
          </div>

          <footer className="border-t border-border py-4 text-center text-xs text-muted-foreground">
            © 2026 Patriot Pacific
            Financial Corp. All rights
            reserved.
          </footer>
        </main>
      </div>

      {/* Sheets */}
      <LoanDetailsSheet />
      <LoanNotesSheet />
      <LoanFilesSheet />

      {/* Toasts */}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[100] flex w-80 flex-col gap-2">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{
                opacity: 0,
                y: 16,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 8,
                scale: 0.96,
              }}
              className="pointer-events-auto flex items-center gap-3 rounded-xl bg-[#2a0713] px-4 py-3 text-sm font-medium text-white shadow-xl ring-1 ring-white/10"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400" />

              <span className="flex-1">
                {toast.message}
              </span>

              <button
                type="button"
                onClick={() =>
                  dismissToast(
                    toast.id,
                  )
                }
                className="text-white/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function StatusRow({
  icon: Icon,
  label,
}: {
  icon: ComponentType<{
    className?: string;
  }>;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-emerald-800">
      <Icon className="h-4 w-4" />

      <span className="flex-1">
        {label}
      </span>

      <CheckCircle2 className="h-4 w-4" />
    </div>
  );
}