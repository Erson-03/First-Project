import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export default function Drawer({
  open, onClose, width = 920, children, header,
}: {
  open: boolean;
  onClose: () => void;
  width?: number;
  children: React.ReactNode;
  header: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-[#1c050d]/45 backdrop-blur-[3px]"
          />
          <motion.div
            initial={{ x: width, opacity: 0.6 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: width, opacity: 0.4 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            style={{ width: `min(${width}px, 94vw)` }}
            className="card-shadow-lg fixed inset-y-3 right-3 z-50 flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-black/5"
          >
            <div className="sidebar-gradient relative flex shrink-0 items-center gap-3 px-6 py-4">
              <div className="flex min-w-0 flex-1 items-center gap-3">{header}</div>
              <button
                onClick={onClose}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            </div>
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
