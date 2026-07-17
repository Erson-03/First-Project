import React, { createContext, useContext, useMemo, useState, useCallback } from "react";
import {
  initialNotes, initialFiles, initialUsers, initialsOf,
} from "../data/mock";
import type { Loan, Note, FileItem, UserRecord } from "../data/mock";

export type PanelKind = "details" | "notes" | "files" | null;

interface WorkspaceState {
  activeLoan: Loan | null;
  panel: PanelKind;
  openPanel: (loan: Loan, panel: Exclude<PanelKind, null>) => void;
  closePanel: () => void;
  notes: Record<string, Note[]>;
  addNote: (loanId: string, body: string) => void;
  files: Record<string, { folders: string[]; files: FileItem[] }>;
  addFolder: (loanId: string, name: string) => void;
  addFile: (loanId: string, folder: string, name: string, size: string) => void;
  deleteFile: (loanId: string, fileId: number) => void;
  users: UserRecord[];
  addUser: (u: Omit<UserRecord, "id" | "dateAdded" | "lastActive">) => void;
  setUserStatus: (id: number, status: UserRecord["status"]) => void;
  deleteUser: (id: number) => void;
  toasts: { id: number; message: string }[];
  pushToast: (message: string) => void;
  dismissToast: (id: number) => void;
}

const Ctx = createContext<WorkspaceState | null>(null);

let toastId = 0;

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [activeLoan, setActiveLoan] = useState<Loan | null>(null);
  const [panel, setPanel] = useState<PanelKind>(null);
  const [notes, setNotes] = useState(initialNotes);
  const [files, setFiles] = useState(initialFiles);
  const [users, setUsers] = useState(initialUsers);
  const [toasts, setToasts] = useState<{ id: number; message: string }[]>([]);

  const pushToast = useCallback((message: string) => {
    const id = ++toastId;
    setToasts((t) => [...t, { id, message }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const openPanel = useCallback((loan: Loan, p: Exclude<PanelKind, null>) => {
    setActiveLoan(loan);
    setPanel(p);
  }, []);

  const closePanel = useCallback(() => setPanel(null), []);

  const addNote = useCallback((loanId: string, body: string) => {
    setNotes((n) => {
      const list = n[loanId] ?? [];
      const now = new Date();
      const time = now.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
      return {
        ...n,
        [loanId]: [
          ...list,
          { id: Date.now(), author: "Jeffrey Manalo", initials: initialsOf("Jeffrey Manalo"), time, body },
        ],
      };
    });
  }, []);

  const addFolder = useCallback((loanId: string, name: string) => {
    setFiles((f) => {
      const cur = f[loanId] ?? { folders: [], files: [] };
      if (cur.folders.includes(name)) return f;
      return { ...f, [loanId]: { ...cur, folders: [...cur.folders, name] } };
    });
  }, []);

  const addFile = useCallback((loanId: string, folder: string, name: string, size: string) => {
    setFiles((f) => {
      const cur = f[loanId] ?? { folders: [], files: [] };
      const ext = name.split(".").pop()?.toUpperCase() ?? "FILE";
      return {
        ...f,
        [loanId]: { ...cur, files: [...cur.files, { id: Date.now(), name, type: ext, size, folder }] },
      };
    });
  }, []);

  const deleteFile = useCallback((loanId: string, fileId: number) => {
    setFiles((f) => {
      const cur = f[loanId] ?? { folders: [], files: [] };
      return { ...f, [loanId]: { ...cur, files: cur.files.filter((x) => x.id !== fileId) } };
    });
  }, []);

  const addUser = useCallback((u: Omit<UserRecord, "id" | "dateAdded" | "lastActive">) => {
    setUsers((list) => [
      {
        ...u,
        id: Math.max(0, ...list.map((x) => x.id)) + 1,
        dateAdded: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        lastActive: "Never",
      },
      ...list,
    ]);
  }, []);

  const setUserStatus = useCallback((id: number, status: UserRecord["status"]) => {
    setUsers((list) => list.map((u) => (u.id === id ? { ...u, status } : u)));
  }, []);

  const deleteUser = useCallback((id: number) => {
    setUsers((list) => list.filter((u) => u.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      activeLoan, panel, openPanel, closePanel,
      notes, addNote, files, addFolder, addFile, deleteFile,
      users, addUser, setUserStatus, deleteUser,
      toasts, pushToast, dismissToast,
    }),
    [activeLoan, panel, openPanel, closePanel, notes, addNote, files, addFolder, addFile, deleteFile, users, addUser, setUserStatus, deleteUser, toasts, pushToast, dismissToast]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useWorkspace() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useWorkspace must be used within WorkspaceProvider");
  return ctx;
}
