import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FolderPlus, Upload, Folder, FileText, Trash2, FolderOpen, ChevronRight, List, LayoutGrid,
} from "lucide-react";
import Drawer from "./Drawer";
import { useWorkspace } from "../state/workspace";

export default function LoanFilesSheet() {
  const { activeLoan, panel, closePanel, files, addFolder, addFile, deleteFile, pushToast } = useWorkspace();
  const open = panel === "files" && !!activeLoan;
  const [currentFolder, setCurrentFolder] = useState<string | null>(null);
  const [newFolderMode, setNewFolderMode] = useState(false);
  const [folderName, setFolderName] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [view, setView] = useState<"list" | "grid">("list");

  const data = (activeLoan && files[activeLoan.id]) || { folders: [], files: [] };
  const visibleFiles = currentFolder ? data.files.filter((f) => f.folder === currentFolder) : data.files;

  useEffect(() => {
    if (open) { setCurrentFolder(null); setNewFolderMode(false); setFolderName(""); }
  }, [open, activeLoan?.id]);

  if (!activeLoan) return null;

  const createFolder = () => {
    const name = folderName.trim();
    if (!name) return;
    addFolder(activeLoan.id, name);
    pushToast(`Folder “${name}” created`);
    setFolderName("");
    setNewFolderMode(false);
  };

  const simulateUpload = (names?: string[]) => {
    const pool = names ?? ["Uniform Loan Application.pdf", "Appraisal Report.pdf", "HOI Policy.pdf", "Title Commitment.pdf"];
    const name = pool[Math.floor(Math.random() * pool.length)];
    const size = `${(Math.random() * 3 + 0.2).toFixed(1)} MB`;
    addFile(activeLoan.id, currentFolder ?? "All Files", name, size);
    pushToast(`Uploaded ${name}`);
  };

  return (
    <Drawer
      open={open}
      onClose={closePanel}
      width={880}
      header={
        <>
          <Folder className="h-5 w-5 shrink-0 text-amber-300" />
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-rose-200/60">Loan Files</p>
            <h2 className="font-display truncate text-lg font-bold text-white">
              #{activeLoan.id} <span className="mx-1.5 text-white/30">·</span> {activeLoan.borrower}
            </h2>
          </div>
          <button
            onClick={() => setNewFolderMode(true)}
            className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-amber-400 px-4 py-1.5 text-xs font-bold text-[#2a0713] shadow-md shadow-amber-400/20 transition hover:brightness-105 active:scale-95"
          >
            <FolderPlus className="h-3.5 w-3.5" /> New Folder
          </button>
        </>
      }
    >
      <div className="flex min-h-0 flex-1">
        {/* Library sidebar */}
        <div className="w-52 shrink-0 space-y-4 overflow-y-auto border-r border-border bg-stone-50/70 p-4">
          <div>
            <p className="px-2 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Library</p>
            <button
              onClick={() => setCurrentFolder(null)}
              className={`mt-1.5 flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-semibold transition ${!currentFolder ? "bg-rose-700 text-white shadow-sm" : "text-foreground/80 hover:bg-muted"}`}
            >
              <List className="h-4 w-4" /> All Files
              <span className={`ml-auto text-xs ${!currentFolder ? "text-rose-100" : "text-muted-foreground"}`}>{data.files.length}</span>
            </button>
          </div>
          <div>
            <p className="px-2 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Folders</p>
            <div className="mt-1.5 space-y-0.5">
              {data.folders.map((f) => (
                <button
                  key={f}
                  onClick={() => setCurrentFolder(f)}
                  className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium transition ${currentFolder === f ? "bg-rose-50 text-rose-700 ring-1 ring-rose-100" : "text-foreground/80 hover:bg-muted"}`}
                >
                  {currentFolder === f ? <FolderOpen className="h-4 w-4" /> : <Folder className="h-4 w-4 text-amber-500" />}
                  <span className="truncate">{f}</span>
                  <span className="ml-auto text-xs text-muted-foreground">{data.files.filter((x) => x.folder === f).length}</span>
                </button>
              ))}
              {data.folders.length === 0 && <p className="px-2.5 py-1 text-xs italic text-muted-foreground">No folders yet.</p>}
              {newFolderMode && (
                <div className="flex items-center gap-1.5 px-1 pt-1">
                  <input
                    autoFocus
                    value={folderName}
                    onChange={(e) => setFolderName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && createFolder()}
                    placeholder="Folder name"
                    className="h-8 w-full rounded-lg border border-input bg-white px-2 text-xs outline-none focus:border-rose-400"
                  />
                  <button onClick={createFolder} className="h-8 shrink-0 rounded-lg bg-rose-700 px-2.5 text-xs font-bold text-white">Add</button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Dropzone */}
          <div className="shrink-0 p-4 pb-2">
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); simulateUpload(); }}
              onClick={() => simulateUpload()}
              className={`flex cursor-pointer items-center justify-center gap-3 rounded-xl border-2 border-dashed px-4 py-5 text-sm transition ${
                dragOver ? "border-rose-500 bg-rose-50 text-rose-700" : "border-stone-200 bg-white text-muted-foreground hover:border-rose-300 hover:text-rose-600"
              }`}
            >
              <Upload className="h-4 w-4" />
              <span><b>Drag & drop files here</b> or click to browse · Max 20 MB</span>
            </div>
          </div>

          {/* Breadcrumb + view toggle */}
          <div className="flex shrink-0 items-center gap-1.5 px-5 py-2 text-sm">
            <button onClick={() => setCurrentFolder(null)} className="font-semibold text-muted-foreground hover:text-rose-700">All Files</button>
            {currentFolder && (
              <>
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="font-bold text-foreground">{currentFolder}</span>
              </>
            )}
            <button
              onClick={() => setView(view === "list" ? "grid" : "list")}
              className="ml-auto grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition hover:bg-muted"
              title="Toggle view"
            >
              {view === "list" ? <LayoutGrid className="h-4 w-4" /> : <List className="h-4 w-4" />}
            </button>
          </div>

          {/* Files */}
          <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5">
            {visibleFiles.length > 0 ? (
              view === "list" ? (
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-border text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                      <th className="py-2">Name</th>
                      <th className="py-2">Type</th>
                      <th className="py-2">Size</th>
                      <th className="py-2 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleFiles.map((f) => (
                      <tr key={f.id} className="row-hover border-b border-border/60 last:border-0">
                        <td className="py-2.5">
                          <span className="flex items-center gap-2.5 text-sm font-medium">
                            <span className="grid h-8 w-8 place-items-center rounded-lg bg-rose-50 text-rose-500"><FileText className="h-4 w-4" /></span>
                            {f.name}
                          </span>
                        </td>
                        <td className="py-2.5 text-sm text-muted-foreground">{f.type}</td>
                        <td className="py-2.5 text-sm tabular-nums text-muted-foreground">{f.size}</td>
                        <td className="py-2.5 text-right">
                          <button onClick={() => { deleteFile(activeLoan.id, f.id); pushToast(`Deleted ${f.name}`); }} className="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition hover:bg-rose-50 hover:text-rose-600">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {visibleFiles.map((f) => (
                    <motion.div key={f.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                      className="card-shadow group rounded-xl border border-border bg-white p-4">
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-rose-50 text-rose-500"><FileText className="h-5 w-5" /></div>
                      <p className="mt-3 truncate text-sm font-semibold">{f.name}</p>
                      <p className="text-xs text-muted-foreground">{f.type} · {f.size}</p>
                      <button onClick={() => { deleteFile(activeLoan.id, f.id); pushToast(`Deleted ${f.name}`); }}
                        className="mt-2 hidden text-xs font-semibold text-rose-600 group-hover:block">Delete</button>
                    </motion.div>
                  ))}
                </div>
              )
            ) : (
              <div className="grid h-full place-items-center py-14 text-center">
                <div>
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-stone-100 text-stone-400">
                    <FolderOpen className="h-8 w-8" />
                  </div>
                  <p className="font-display mt-4 text-lg font-bold">This folder is empty</p>
                  <p className="mt-1 text-sm text-muted-foreground">Create a folder or upload files to get started</p>
                  <div className="mt-4 flex justify-center gap-2">
                    <button onClick={() => setNewFolderMode(true)} className="inline-flex items-center gap-1.5 rounded-full bg-rose-700 px-4 py-2 text-sm font-bold text-white shadow-md shadow-rose-700/25 transition hover:brightness-110 active:scale-95">
                      <FolderPlus className="h-4 w-4" /> New Folder
                    </button>
                    <button onClick={() => simulateUpload()} className="inline-flex items-center gap-1.5 rounded-full border border-input bg-white px-4 py-2 text-sm font-semibold shadow-sm transition hover:border-rose-300 hover:text-rose-700">
                      <Upload className="h-4 w-4" /> Upload Files
                    </button>
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">Right-click anywhere for more options</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex shrink-0 items-center justify-between border-t border-border bg-stone-50/70 px-5 py-3 text-xs text-muted-foreground">
            <span>{data.folders.length} folders, {data.files.length} files</span>
            <span>Max 20 MB</span>
          </div>
        </div>
      </div>
    </Drawer>
  );
}
