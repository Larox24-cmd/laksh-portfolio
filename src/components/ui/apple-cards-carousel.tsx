"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type AppleCard = {
  src: string;
  title: string;
  category: string;
  content?: React.ReactNode;
};

interface CardProps {
  card: AppleCard;
  index: number;
  layout?: boolean;
}

export function Card({ card, index, layout = false }: CardProps) {
  return (
    <motion.article
      layout={layout}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.4 }}
      className="relative h-full w-full overflow-hidden rounded-[32px] border border-white/20 bg-white/90 shadow-[0_20px_80px_rgba(15,23,42,0.16)] backdrop-blur dark:border-white/10 dark:bg-zinc-900/80"
    >
      <div className="relative h-72 w-full overflow-hidden">
        <Image
          src={card.src}
          alt={card.title}
          fill
          priority={index === 0}
          sizes="(min-width: 1024px) 420px, (min-width: 768px) 360px, 90vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-2 p-6">
          <span className="inline-flex w-fit rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-900 shadow dark:bg-zinc-100">
            {card.category}
          </span>
          <h3 className="text-2xl font-semibold text-white drop-shadow-lg">{card.title}</h3>
        </div>
      </div>
      {card.content && (
        <div className="flex flex-col gap-4 p-6 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          {card.content}
        </div>
      )}
    </motion.article>
  );
}

interface CarouselProps {
  items: React.ReactNode[];
  className?: string;
}

export function Carousel({ items, className }: CarouselProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  const scrollToCard = (direction: "next" | "prev") => {
    const container = containerRef.current;
    if (!container) return;

    const cardWidth = container.firstElementChild?.clientWidth ?? 0;
    const offset = direction === "next" ? cardWidth + 24 : -(cardWidth + 24);
    container.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <div className={cn("relative", className)}>
      <div
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6"
        ref={containerRef}
      >
        {items.map((item, index) => (
          <div
            key={index}
            className="snap-center"
            style={{ minWidth: "min(100%, 22rem)", maxWidth: "22rem" }}
          >
            {item}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white via-white/60 to-transparent dark:from-zinc-950 dark:via-zinc-950/60" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white via-white/60 to-transparent dark:from-zinc-950 dark:via-zinc-950/60" />
      <div className="mt-4 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => scrollToCard("prev")}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-700 shadow transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          aria-label="Previous project"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => scrollToCard("next")}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-700 shadow transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          aria-label="Next project"
        >
          ›
        </button>
      </div>
    </div>
  );
}

