"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type TimelineItem = {
  title: string;
  content: React.ReactNode;
};

interface TimelineProps {
  data: TimelineItem[];
  className?: string;
}

export function Timeline({ data, className }: TimelineProps) {
  return (
    <div className={cn("relative", className)}>
      <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-teal-400 via-sky-400 to-indigo-500 dark:from-teal-300 dark:via-sky-300 dark:to-indigo-400" />
      <div className="space-y-12 pl-12">
        {data.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative"
          >
            <div className="absolute -left-[2.1rem] flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-lg ring-4 ring-white/60 dark:bg-zinc-900 dark:ring-zinc-900/70">
              <div className="h-3 w-3 rounded-full bg-gradient-to-br from-teal-500 via-sky-500 to-indigo-500" />
            </div>
            <div className="rounded-3xl border border-white/40 bg-white/80 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.12)] backdrop-blur dark:border-white/10 dark:bg-zinc-900/70">
              <h3 className="text-lg font-semibold uppercase tracking-[0.4em] text-zinc-900 dark:text-zinc-100">
                {item.title}
              </h3>
              <div className="mt-4 text-sm text-zinc-700 dark:text-zinc-300">{item.content}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

