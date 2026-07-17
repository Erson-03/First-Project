import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search, ChevronDown, Download, UserPlus, ShieldCheck, MailCheck, UserX,
  Lock, Bell, Trash2, X, KeyRound,
} from "lucide-react";
import { useWorkspace } from "../state/workspace";
import { avatarPalette, initialsOf } from "../data/mock";
import type { UserRecord } from "../data/mock";

type Tab = "Registered" | "Pending" | "Deactivated";
const TABS: { key: Tab; icon: React.ElementType }[] = [
  { key: "Registered", icon: ShieldCheck },
  { key: "Pending", icon: MailCheck },
  { key: "Deactivated", icon: UserX },
];
const ROLES = ["All roles", "Admin", "Loan Officer", "Processor", "Accounting"];

export default function Users() {
  const { users, addUser, setUserStatus, deleteUser, pushToast } = useWorkspace();
  const [tab, setTab] = useState<Tab>("Registered");
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("All roles");
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", role: "Loan Officer" });

  const counts = useMemo(() => ({
    Registered: users.filter((u) => u.status === "Registered").length,
    Pending: users.filter((u) => u.status === "Pending").length,
    Deactivated: users.filter((u) => u.status === "Deactivated").length,
  }), [users]);

  const filtered = users.filter((u) => {
    const q = query.toLowerCase();
    return (
      u.status === tab &&
      (role === "All roles" || u.role === role) &&
      (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
    );
  });

  const toggle = (id: number) => {
    setSelected((s) => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const exportCsv = () => {
    const body = filtered.map((u) => `"${u.name}",${u.email},${u.role},${u.status},"${u.dateAdded}","${u.lastActive}"`).join("\n");
    const url = URL.createObjectURL(new Blob([`Name,Email,Role,Status,Date Added,Last Active\n${body}`], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url; a.download = "users-export.csv"; a.click();
    URL.revokeObjectURL(url);
    pushToast(`Exported ${filtered.length} users`);
  };

  const submitAdd = () => {
    if (!form.name.trim() || !form.email.trim()) return;
    addUser({ name: form.name.trim(), email: form.email.trim(), role: form.role as UserRecord["role"], status: "Pending" });
    setAddOpen(false);
    setForm({ name: "", email: "", role: "Loan Officer" });
    setTab("Pending");
    pushToast(`Invitation sent to ${form.email}`);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
      className="card-shadow overflow-hidden rounded-2xl border border-border bg-card">

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 border-b border-border bg-white/60 px-5 py-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search users…"
            className="h-9 w-60 rounded-full border border-input bg-white pl-9 pr-4 text-sm outline-none transition focus:border-rose-400 focus:ring-4 focus:ring-rose-500/10" />
        </div>

        {/* Status tabs */}
        <div className="flex rounded-full border border-input bg-white p-1">
          {TABS.map(({ key, icon: Icon }) => (
            <button key={key} onClick={() => { setTab(key); setSelected(new Set()); }}
              className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${tab === key ? "bg-rose-700 text-white shadow-sm" : "text-muted-foreground hover:bg-muted"}`}>
              <Icon className="h-3.5 w-3.5" />
              {key}
              <span className={`rounded-full px-1.5 text-[10px] ${tab === key ? "bg-white/20" : "bg-muted"}`}>{counts[key]}</span>
            </button>
          ))}
        </div>

        <div className="relative">
          <select value={role} onChange={(e) => setRole(e.target.value)}
            className="h-9 appearance-none rounded-full border border-input bg-white pl-4 pr-9 text-sm font-medium outline-none focus:border-rose-400">
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        </div>

        <button onClick={() => { setQuery(""); setRole("All roles"); }} className="rounded-full px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:bg-muted hover:text-foreground">
          Clear
        </button>

        <div className="ml-auto flex items-center gap-2">
          <button onClick={exportCsv} className="inline-flex items-center gap-1.5 rounded-full border border-input bg-white px-3.5 py-1.5 text-xs font-semibold shadow-sm transition hover:border-rose-300 hover:text-rose-700">
            <Download className="h-3.5 w-3.5" /> Export
          </button>
          <button onClick={() => setAddOpen(true)} className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-rose-700 to-rose-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-rose-700/25 transition hover:brightness-110 active:scale-95">
            <UserPlus className="h-3.5 w-3.5" /> Add User
          </button>
        </div>
      </div>

      {/* Bulk bar */}
      <AnimatePresence>
        {selected.size > 0 && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="flex items-center gap-3 overflow-hidden border-b border-rose-100 bg-rose-50/70 px-5">
            <div className="flex items-center gap-3 py-2.5 text-sm">
              <span className="font-bold text-rose-800">{selected.size} selected</span>
              <button onClick={() => { selected.forEach((id) => setUserStatus(id, "Deactivated")); setSelected(new Set()); pushToast(`${selected.size} user(s) deactivated`); }}
                className="text-xs font-bold text-rose-700 hover:underline">Deactivate</button>
              <button onClick={() => { selected.forEach((id) => deleteUser(id)); setSelected(new Set()); pushToast(`${selected.size} user(s) removed`); }}
                className="text-xs font-bold text-rose-700 hover:underline">Delete</button>
              <button onClick={() => setSelected(new Set())} className="text-xs font-semibold text-muted-foreground hover:underline">Cancel</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] text-left">
          <thead>
            <tr className="border-b border-border bg-stone-50/70 text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
              <th className="w-10 px-5 py-3">
                <input type="checkbox"
                  checked={filtered.length > 0 && filtered.every((u) => selected.has(u.id))}
                  onChange={(e) => setSelected(e.target.checked ? new Set(filtered.map((u) => u.id)) : new Set())}
                  className="h-4 w-4 accent-rose-700" />
              </th>
              <th className="px-3 py-3">User</th>
              <th className="px-3 py-3">Email</th>
              <th className="px-3 py-3">Role</th>
              <th className="px-3 py-3">Date Added</th>
              <th className="px-3 py-3">Last Active</th>
              <th className="px-5 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {filtered.map((u) => (
                <motion.tr key={u.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className={`row-hover border-b border-border/70 last:border-0 ${selected.has(u.id) ? "bg-rose-50/50" : ""}`}>
                  <td className="px-5 py-3">
                    <input type="checkbox" checked={selected.has(u.id)} onChange={() => toggle(u.id)} className="h-4 w-4 accent-rose-700" />
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className={`grid h-9 w-9 place-items-center rounded-full text-xs font-bold ${avatarPalette(u.name)}`}>
                          {initialsOf(u.name)}
                        </div>
                        {u.online && <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-white" />}
                      </div>
                      <span className="text-sm font-bold">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-sm text-muted-foreground">{u.email}</td>
                  <td className="px-3 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${
                      u.role === "Admin" ? "bg-violet-50 text-violet-700 ring-violet-100"
                      : u.role === "Processor" ? "bg-sky-50 text-sky-700 ring-sky-100"
                      : u.role === "Accounting" ? "bg-amber-50 text-amber-700 ring-amber-100"
                      : "bg-stone-100 text-stone-600 ring-stone-200"
                    }`}>{u.role}</span>
                  </td>
                  <td className="px-3 py-3 text-sm tabular-nums text-foreground/90">{u.dateAdded}</td>
                  <td className="px-3 py-3">
                    {u.lastActive === "Just now" ? (
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600">
                        <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-500" /> Just now
                      </span>
                    ) : (
                      <span className="text-sm text-muted-foreground">● {u.lastActive}</span>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-center gap-0.5">
                      <ActionBtn title="Edit profile" onClick={() => pushToast(`Editing ${u.name}`)}><KeyRound className="h-4 w-4" /></ActionBtn>
                      <ActionBtn title="Notification settings" onClick={() => pushToast(`Notification prefs for ${u.name}`)}><Bell className="h-4 w-4" /></ActionBtn>
                      {u.status === "Deactivated" ? (
                        <ActionBtn title="Reactivate" onClick={() => { setUserStatus(u.id, "Registered"); pushToast(`${u.name} reactivated`); }}><Lock className="h-4 w-4 text-emerald-600" /></ActionBtn>
                      ) : (
                        <ActionBtn title="Deactivate" onClick={() => { setUserStatus(u.id, "Deactivated"); pushToast(`${u.name} deactivated`); }}><Lock className="h-4 w-4" /></ActionBtn>
                      )}
                      <ActionBtn title="Reset password" onClick={() => pushToast(`Password reset sent to ${u.email}`)}><MailCheck className="h-4 w-4" /></ActionBtn>
                      <ActionBtn title="Delete" onClick={() => { deleteUser(u.id); pushToast(`${u.name} removed`); }}><Trash2 className="h-4 w-4 text-rose-500" /></ActionBtn>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="px-5 py-16 text-center">
                <p className="font-display text-lg font-bold">No {tab.toLowerCase()} users</p>
                <p className="mt-1 text-sm text-muted-foreground">Try another tab or adjust your filters.</p>
              </td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-border bg-white/60 px-5 py-3.5 text-xs text-muted-foreground">
        Showing {filtered.length} {tab.toLowerCase()} user{filtered.length === 1 ? "" : "s"} · {users.length} total
      </div>

      {/* Add User modal */}
      <AnimatePresence>
        {addOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setAddOpen(false)}
              className="fixed inset-0 z-40 bg-[#1c050d]/45 backdrop-blur-[3px]" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              className="card-shadow-lg fixed left-1/2 top-1/2 z-50 w-[min(440px,92vw)] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6 ring-1 ring-black/5">
              <div className="mb-5 flex items-start justify-between">
                <div>
                  <h3 className="font-display text-lg font-bold">Invite a new user</h3>
                  <p className="text-sm text-muted-foreground">They'll receive an email to set up their account.</p>
                </div>
                <button onClick={() => setAddOpen(false)} className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-muted"><X className="h-4 w-4" /></button>
              </div>
              <div className="space-y-4">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Full name</span>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Jordan Lee"
                    className="h-10 w-full rounded-xl border border-input bg-stone-50/60 px-3 text-sm outline-none focus:border-rose-400 focus:bg-white focus:ring-4 focus:ring-rose-500/10" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Email</span>
                  <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@patriotpacific.com"
                    className="h-10 w-full rounded-xl border border-input bg-stone-50/60 px-3 text-sm outline-none focus:border-rose-400 focus:bg-white focus:ring-4 focus:ring-rose-500/10" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Role</span>
                  <div className="grid grid-cols-2 gap-2">
                    {["Loan Officer", "Admin", "Processor", "Accounting"].map((r) => (
                      <button key={r} onClick={() => setForm({ ...form, role: r })}
                        className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${form.role === r ? "border-rose-500 bg-rose-50 text-rose-700 ring-2 ring-rose-500/20" : "border-input bg-white text-muted-foreground hover:border-stone-300"}`}>
                        {r}
                      </button>
                    ))}
                  </div>
                </label>
              </div>
              <div className="mt-6 flex justify-end gap-2">
                <button onClick={() => setAddOpen(false)} className="rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground hover:bg-muted">Cancel</button>
                <button onClick={submitAdd} disabled={!form.name.trim() || !form.email.trim()}
                  className="rounded-full bg-gradient-to-r from-rose-700 to-rose-600 px-5 py-2 text-sm font-bold text-white shadow-md shadow-rose-700/25 transition hover:brightness-110 active:scale-95 disabled:opacity-40">
                  Send invitation
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ActionBtn({ children, title, onClick }: { children: React.ReactNode; title: string; onClick: () => void }) {
  return (
    <button title={title} onClick={onClick}
      className="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition hover:bg-rose-50 hover:text-rose-700">
      {children}
    </button>
  );
}
