"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn, scrollToSection } from "@/lib/utils";

export type NavItem = {
  name: string;
  link: string;
};

const MotionNav = motion.nav;

export function Navbar({ children }: { children: React.ReactNode }) {
  return (
    <MotionNav
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-4 left-1/2 z-40 w-full max-w-6xl -translate-x-1/2 px-4"
    >
      <div className="relative overflow-hidden rounded-[28px] border border-white/20 bg-white/70 shadow-[0_18px_60px_rgba(15,23,42,0.2)] backdrop-blur dark:border-white/10 dark:bg-zinc-900/70">
        {children}
      </div>
    </MotionNav>
  );
}

export function NavBody({ children }: { children: React.ReactNode }) {
  return (
    <div className="hidden items-center justify-between gap-6 px-6 py-4 md:flex">
      {children}
    </div>
  );
}

export function NavItems({
  items,
  activeLink,
}: {
  items: NavItem[];
  activeLink?: string;
}) {
  return (
    <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-zinc-600 dark:text-zinc-300">
      {items.map((item) => {
        const isActive = activeLink === item.link.replace("#", "");
        return (
          <button
            key={item.link}
            onClick={() => scrollToSection(item.link.replace("#", ""))}
            className={cn(
              "relative rounded-full px-4 py-2 transition",
              isActive
                ? "text-zinc-900 dark:text-white"
                : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="navbar-active-pill"
                className="absolute inset-0 -z-10 rounded-full bg-zinc-900/10 dark:bg-white/10"
                transition={{ type: "spring", stiffness: 200, damping: 24 }}
              />
            )}
            {item.name}
          </button>
        );
      })}
    </div>
  );
}

export function NavbarLogo({ className }: { className?: string }) {
  return (
    <button
      onClick={() => scrollToSection("home")}
      className={cn(
        "flex items-center gap-3 rounded-full border border-transparent bg-zinc-900/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.4em] text-white transition hover:border-zinc-700 hover:bg-zinc-900 dark:bg-white/90 dark:text-zinc-900",
        className
      )}
    >
      LAKSHANAND · ROBOTICS
    </button>
  );
}

export function NavbarButton({
  variant = "primary",
  className,
  children,
  onClick,
}: {
  variant?: "primary" | "secondary";
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  const variantClasses =
    variant === "primary"
      ? "bg-gradient-to-r from-teal-500 to-sky-500 text-white hover:from-teal-400 hover:to-sky-400"
      : "border border-zinc-300 bg-white/70 text-zinc-700 hover:bg-white dark:border-zinc-700 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:bg-zinc-900";

  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] transition",
        variantClasses,
        className
      )}
    >
      {children}
    </button>
  );
}

export function MobileNav({ children }: { children: React.ReactNode }) {
  return <div className="md:hidden">{children}</div>;
}

export function MobileNavHeader({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center justify-between px-4 py-3">{children}</div>;
}

export function MobileNavToggle({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-zinc-300 bg-white/80 text-zinc-700 transition hover:bg-white dark:border-zinc-700 dark:bg-zinc-900/70 dark:text-zinc-200"
      aria-label="Toggle navigation"
    >
      <span className="relative flex h-4 w-6 flex-col justify-between">
        <span
          className={cn(
            "block h-[2px] w-full rounded-full bg-current transition",
            isOpen ? "translate-y-[6px] rotate-45" : ""
          )}
        />
        <span className={cn("block h-[2px] w-full rounded-full bg-current transition", isOpen ? "opacity-0" : "")}
        />
        <span
          className={cn(
            "block h-[2px] w-full rounded-full bg-current transition",
            isOpen ? "-translate-y-[6px] -rotate-45" : ""
          )}
        />
      </span>
    </button>
  );
}

export function MobileNavMenu({
  isOpen,
  onClose,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="border-t border-white/30 bg-white/80 px-4 pb-4 pt-2 backdrop-blur dark:border-white/10 dark:bg-zinc-900/80"
        >
          <div className="flex flex-col gap-3 text-sm font-medium uppercase tracking-[0.3em] text-zinc-600 dark:text-zinc-300">
            {React.Children.map(children, (child) => (
              <div onClick={onClose}>{child}</div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

