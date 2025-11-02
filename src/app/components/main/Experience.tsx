"use client";

import React from 'react';
import { Timeline } from '@/components/ui/timeline';

const timelineData = [
  {
    title: '2024 · Master Linque Automation',
    content: (
      <div className="space-y-4">
        <p>
          Industrial automation internship focused on ABB and FANUC robotic cells. I tuned servo and stepper motor pairings, authored ROS2 motion sequences, and fused encoder, IMU, and force-torque data for responsive manipulation.
        </p>
        <ul className="space-y-2">
          <li className="flex gap-3 text-sm">
            <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-sky-500" />
            Delivered reusable deployment playbooks that reduced cell bring-up time by 30%.
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-sky-500" />
            Integrated pneumatic tooling, PLC logic, and ROS2 nodes into a cohesive automation stack.
          </li>
        </ul>
      </div>
    ),
  },
  {
    title: '2023 – 2024 · Arrow Coach Builder',
    content: (
      <div className="space-y-4">
        <p>
          Engineering intern embedded with production planning in Chennai. I mapped fabrication workflows, modeled material usage, and developed cost-saving interventions for specialty vehicle builds.
        </p>
        <ul className="space-y-2">
          <li className="flex gap-3 text-sm">
            <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-emerald-500" />
            Collaborated with cross-functional teams to implement a 15% production cost reduction plan.
          </li>
          <li className="flex gap-3 text-sm">
            <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-emerald-500" />
            Designed an affordable mobile sanitation unit for police field operations, from CAD to fabrication notes.
          </li>
        </ul>
      </div>
    ),
  },
  {
    title: 'Leadership at Arizona State University',
    content: (
      <div className="space-y-4">
        <p>
          Beyond labs, I invest in community building at ASU—supporting incoming engineers and celebrating the Fulton Schools culture.
        </p>
        <ul className="space-y-2 text-sm">
          <li className="flex gap-3">
            <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-fuchsia-500" />
            Section Leader for ASU 101, facilitating collaborative learning environments for first-year students.
          </li>
          <li className="flex gap-3">
            <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-fuchsia-500" />
            C2 Camp Counsellor guiding E2 orientation cohorts and sharing robotics pathways.
          </li>
          <li className="flex gap-3">
            <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-fuchsia-500" />
            FACE Assistant communicating the value of Fulton Schools programs to peers and visitors.
          </li>
        </ul>
      </div>
    ),
  },
];

function Experience() {
  return (
    <section className="w-full px-4 py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
        <div className="text-center">
          <p className="font-mono text-sm uppercase tracking-[0.4em] text-zinc-200">Journey</p>
          <h2 className="mt-3 text-3xl font-semibold text-white drop-shadow-lg md:text-5xl">
            A timeline of building, mentoring, and shipping robotics impact.
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-zinc-100/80">
            Each milestone connects classroom theory with manufacturing floors and student leadership moments. Scroll to see how the story unfolds.
          </p>
        </div>

        <Timeline data={timelineData} className="mx-auto max-w-4xl" />
      </div>
    </section>
  );
}

export default Experience;
