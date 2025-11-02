"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonState = "idle" | "loading" | "success";

type StatefulButtonProps = {
  onClick?: () => Promise<unknown> | void;
  className?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ onClick, className, children, ...buttonProps }: StatefulButtonProps) {
  const [state, setState] = React.useState<ButtonState>("idle");
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);
  const { onClick: htmlOnClick, ...rest } = buttonProps;

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    if (state === "loading") return;
    htmlOnClick?.(event);

    if (!onClick) return;

    const result = onClick();
    if (result instanceof Promise) {
      try {
        setState("loading");
        await result;
        setState("success");
        timeoutRef.current = setTimeout(() => setState("idle"), 2200);
      } catch (error) {
        console.error(error);
        setState("idle");
      }
    }
  };

  return (
    <button
      {...rest}
      onClick={handleClick}
      disabled={state === "loading"}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 rounded-full border border-transparent bg-gradient-to-r from-teal-500 via-sky-500 to-indigo-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white shadow-lg transition hover:from-teal-400 hover:via-sky-400 hover:to-indigo-400 disabled:cursor-not-allowed disabled:opacity-75",
        className
      )}
    >
      <AnimatePresence initial={false} mode="wait">
        {state === "idle" && (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            {children}
          </motion.span>
        )}
        {state === "loading" && (
          <motion.span
            key="loading"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-3"
          >
            <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v2a6 6 0 00-6 6H4z"
              />
            </svg>
            Sending...
          </motion.span>
        )}
        {state === "success" && (
          <motion.span
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-3"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5">
              <path
                d="M16.704 5.292a1 1 0 00-1.408-1.42l-6.597 6.545-2.56-2.545a1 1 0 00-1.411 1.418l3.273 3.254a1 1 0 001.407-.006l7.296-7.246z"
                fill="currentColor"
              />
            </svg>
            Sent!
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

