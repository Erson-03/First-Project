import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Search, MoreHorizontal, Paperclip, Smile, Send, Reply, MessageSquareText } from "lucide-react";
import Drawer from "./Drawer";
import { useWorkspace } from "../state/workspace";
import { avatarPalette } from "../data/mock";

export default function LoanNotesSheet() {
  const { activeLoan, panel, closePanel, notes, addNote, pushToast } = useWorkspace();
  const open = panel === "notes" && !!activeLoan;
  const [draft, setDraft] = useState("");
  const [query, setQuery] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const list = (activeLoan ? notes[activeLoan.id] ?? [] : []).filter(
    (n) => !query || n.body.toLowerCase().includes(query.toLowerCase()) || n.author.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (open) {
      setDraft("");
      setQuery("");
      setTimeout(() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" }), 150);
    }
  }, [open, activeLoan?.id]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [list.length]);

  if (!activeLoan) return null;

  const post = () => {
    const body = draft.trim();
    if (!body) return;
    addNote(activeLoan.id, body);
    setDraft("");
    pushToast("Note posted — team notified");
  };

  return (
    <Drawer
      open={open}
      onClose={closePanel}
      width={720}
      header={
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-rose-200/60">Loan Notes</p>
          <h2 className="font-display truncate text-lg font-bold text-white">
          <span className="font-mono text-amber-300">{activeLoan.id}</span>
            <span className="mx-2 text-white/30">·</span>
            {activeLoan.borrower}
          </h2>
        </div>
      }
    >
      {/* Toolbar */}
      <div className="flex shrink-0 items-center gap-2 border-b border-border px-5 py-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes…"
            className="h-9 w-full rounded-full border border-input bg-stone-50/60 pl-9 pr-4 text-sm outline-none transition focus:border-rose-400 focus:bg-white focus:ring-4 focus:ring-rose-500/10"
          />
        </div>
        <button onClick={() => pushToast("Note options")} className="grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition hover:bg-muted">
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>

      {/* Notes thread */}
      <div ref={scrollRef} className="min-h-0 flex-1 space-y-6 overflow-y-auto bg-stone-50/50 px-6 py-6">
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">July 2026</p>
        {list.map((n, i) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.3 }}
            className="flex gap-3.5"
          >
            <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-bold ring-2 ring-white ${avatarPalette(n.author)}`}>
              {n.initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-bold">{n.author}</span>
                <span className="text-xs text-muted-foreground">{n.time}</span>
              </div>
              <div className="card-shadow mt-1.5 rounded-2xl rounded-tl-md border border-border bg-white px-4 py-3 text-sm leading-relaxed text-foreground/90">
                {n.body}
              </div>
              <button onClick={() => setDraft((d) => `@${n.author.split(" ")[0]} ` + d)} className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground transition hover:text-rose-700">
                <Reply className="h-3 w-3" /> Reply
              </button>
            </div>
          </motion.div>
        ))}
        {list.length === 0 && (
          <div className="grid place-items-center py-16 text-center">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-rose-50 text-rose-400">
              <MessageSquareText className="h-7 w-7" />
            </div>
            <p className="font-display mt-3 font-bold">No notes yet</p>
            <p className="mt-1 max-w-60 text-sm text-muted-foreground">Start the conversation — everyone on this loan gets notified.</p>
          </div>
        )}
      </div>

      {/* Composer */}
      <div className="shrink-0 border-t border-border bg-white p-4">
        <p className="mb-2 flex items-center gap-2 px-1 text-xs text-muted-foreground">
          <span className={`grid h-5 w-5 place-items-center rounded-full text-[9px] font-bold ${avatarPalette("Jeffrey Manalo")}`}>JM</span>
          Posting as <span className="font-bold text-foreground">Jeffrey Manalo</span>
        </p>
        <div className="flex items-end gap-2 rounded-2xl border border-input bg-stone-50/60 p-2 transition focus-within:border-rose-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-rose-500/10">
          <button onClick={() => pushToast("Attach files from the Files tab")} className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-muted-foreground transition hover:bg-muted hover:text-foreground">
            <Paperclip className="h-4 w-4" />
          </button>
          <button onClick={() => setDraft((d) => d + " 👍")} className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-muted-foreground transition hover:bg-muted hover:text-foreground">
            <Smile className="h-4 w-4" />
          </button>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); post(); } }}
            rows={1}
            placeholder="Write a note… Everyone on this loan is notified."
            className="max-h-32 min-h-9 flex-1 resize-none bg-transparent px-1 py-2 text-sm outline-none"
          />
          <button
            onClick={post}
            disabled={!draft.trim()}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-rose-700 to-rose-600 text-white shadow-md shadow-rose-700/25 transition hover:brightness-110 active:scale-90 disabled:from-stone-300 disabled:to-stone-300 disabled:shadow-none"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Drawer>
  );
}
