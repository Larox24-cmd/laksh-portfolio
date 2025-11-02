"use client";

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const features = [
  {
    title: 'Prototype robotics stacks fast',
    description:
      'Blend ROS2, PLC logic, and embedded firmware to spin up automation cells that are reliable enough for production but nimble enough for experimentation.',
    className: 'col-span-1 lg:col-span-4 border-b lg:border-r',
    skeleton: <PrototypeSkeleton />,
  },
  {
    title: 'Design hardware that invites interaction',
    description:
      'From PCB layouts to enclosure fabrication, every build is tuned for the people who will live with it—students, operators, or researchers.',
    className: 'border-b col-span-1 lg:col-span-2',
    skeleton: <FabricationSkeleton />,
  },
  {
    title: 'Perception and AI that power autonomy',
    description:
      'Deploy GPU-accelerated computer vision, sensor fusion, and machine learning to help robots see, interpret, and respond.',
    className: 'col-span-1 lg:col-span-3 lg:border-r',
    skeleton: <PerceptionSkeleton />,
  },
  {
    title: 'Global collaboration mindset',
    description:
      'Mentor peers, document integrations, and keep multidisciplinary teams aligned from Chennai to Arizona.',
    className: 'col-span-1 lg:col-span-3 border-b lg:border-none',
    skeleton: <GlobeSkeleton />,
  },
];

function PrototypeSkeleton() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl bg-white/90 p-6 shadow-lg dark:bg-zinc-900/70">
      <div className="grid gap-3 text-sm text-zinc-600 dark:text-zinc-300">
        {["ROS2 nodes", "PLC ladder logic", "Embedded C drivers", "Robotic arm simulation"].map((item) => (
          <div key={item} className="flex items-center gap-3 rounded-2xl border border-zinc-200/60 bg-gradient-to-r from-white to-zinc-50/60 px-4 py-3 dark:border-white/10 dark:from-zinc-900 dark:to-zinc-800/70">
            <span className="inline-flex h-2 w-2 rounded-full bg-teal-500" />
            {item}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent dark:from-zinc-900" />
    </div>
  );
}

function FabricationSkeleton() {
  const photos = [
    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1529429617124-aee106cc69aa?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1452690700222-8a2a1a109f4c?q=80&w=1200&auto=format&fit=crop',
  ];

  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-3xl bg-white/90 p-6 shadow-lg dark:bg-zinc-900/70">
      <div className="flex items-center gap-4">
        {photos.map((photo, index) => (
          <motion.div
            key={photo}
            whileHover={{ scale: 1.05, rotate: index === 1 ? 0 : index === 0 ? -2 : 3 }}
            className="overflow-hidden rounded-2xl border border-white/60 bg-white shadow-xl dark:border-white/10 dark:bg-zinc-900"
          >
            <Image
              src={photo}
              alt="fabrication"
              width={112}
              height={120}
              className="h-28 w-24 object-cover"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function PerceptionSkeleton() {
  const charts = [
    { label: 'Sensor Fusion', color: 'from-sky-400 to-indigo-500' },
    { label: 'Computer Vision', color: 'from-emerald-400 to-teal-500' },
    { label: 'ML Ops', color: 'from-fuchsia-400 to-purple-500' },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-3xl bg-white/90 p-6 shadow-lg dark:bg-zinc-900/70">
      <div className="space-y-4">
        {charts.map((chart) => (
          <div key={chart.label}>
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">
              <span>{chart.label}</span>
              <span>Performance</span>
            </div>
            <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-zinc-200/70 dark:bg-zinc-800">
              <div className={cn('h-full rounded-full bg-gradient-to-r', chart.color)} style={{ width: `${70 + Math.random() * 20}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-2xl border border-white/60 bg-zinc-50/80 p-4 text-xs uppercase tracking-[0.3em] text-zinc-500 dark:border-white/10 dark:bg-zinc-900/60">
        CUDA · SYCL · TensorFlow · PyTorch · OpenCV · Vertex AI · LangChain
      </div>
    </div>
  );
}

function GlobeSkeleton() {
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const element = canvasRef.current;
    let frame = 0;
    let animationFrame: number;
    const animate = () => {
      frame += 0.5;
      element.style.backgroundPosition = `${frame % 200}% ${frame % 200}%`;
      animationFrame = requestAnimationFrame(animate);
    };
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <div className="relative flex h-full items-center justify-center overflow-hidden rounded-3xl bg-white/90 p-6 shadow-lg dark:bg-zinc-900/70">
      <div
        ref={canvasRef}
        className="aspect-square w-56 max-w-full rounded-full border border-white/40 bg-[radial-gradient(circle_at_30%_30%,rgba(45,212,191,0.6),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(14,165,233,0.6),transparent_60%),radial-gradient(circle_at_50%_50%,rgba(129,140,248,0.5),transparent_65%)] blur-[0.2px]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-white/20 mix-blend-overlay" />
    </div>
  );
}

function FeatureCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('relative overflow-hidden border-white/30 bg-white/70 p-6 backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/60 sm:p-8', className)}>
      {children}
    </div>
  );
}

function FeatureTitle({ children }: { children: React.ReactNode }) {
  return <p className="text-left text-2xl font-semibold text-white drop-shadow-lg">{children}</p>;
}

function FeatureDescription({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 max-w-md text-left text-sm text-zinc-100/80">{children}</p>;
}

function Skills() {
  return (
    <section className="w-full px-4 py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
        <div className="text-center">
          <p className="font-mono text-sm uppercase tracking-[0.4em] text-zinc-200">Capabilities</p>
          <h2 className="mt-3 text-3xl font-semibold text-white drop-shadow-lg md:text-5xl">
            Built to architect full-stack robotics systems.
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-zinc-100/80">
            Whether the brief calls for ROS2 control, PCB design, or GPU-accelerated perception, I bring the tools and curiosity needed to launch reliable automation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 rounded-[36px] border border-white/20 bg-white/10 p-6 shadow-[0_30px_120px_rgba(15,23,42,0.35)] backdrop-blur-xl lg:grid-cols-6">
          {features.map((feature) => (
            <FeatureCard key={feature.title} className={feature.className}>
              <FeatureTitle>{feature.title}</FeatureTitle>
              <FeatureDescription>{feature.description}</FeatureDescription>
              <div className="mt-6 h-full w-full">{feature.skeleton}</div>
            </FeatureCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
