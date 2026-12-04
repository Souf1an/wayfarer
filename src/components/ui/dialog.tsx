"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  className?: string;
  children: ReactNode;
}

/** shadcn-style wrapper around Radix Dialog: focus trap, Escape, backdrop click and scroll lock. */
export function Modal({ open, onClose, title, closeLabel, className, children }: ModalProps) {
  // The dialogs are opened from many places, so remember the opener and give focus back to it.
  const opener = useRef<HTMLElement | null>(null);

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay forceMount asChild>
              <motion.div className="fixed inset-0 z-50 bg-ink/75" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            </Dialog.Overlay>
            <Dialog.Content
              forceMount
              asChild
              aria-describedby={undefined}
              onOpenAutoFocus={() => {
                opener.current = document.activeElement as HTMLElement | null;
              }}
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                opener.current?.focus({ preventScroll: true });
              }}
            >
              <motion.div
                className={cn("fixed inset-0 z-50 flex flex-col bg-page text-fg outline-none sm:inset-6 lg:inset-y-10", className)}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <Dialog.Title className="sr-only">{title}</Dialog.Title>
                <Dialog.Close className="absolute end-0 top-0 z-10 grid size-14 cursor-pointer place-items-center bg-fg text-page">
                  <X aria-hidden className="size-5" />
                  <span className="sr-only">{closeLabel}</span>
                </Dialog.Close>
                {children}
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
