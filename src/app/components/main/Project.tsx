"use client";

import React from 'react';
import { Carousel, Card } from '@/components/ui/apple-cards-carousel';

const projectCards = [
  {
    category: 'Automation',
    title: 'IoT-Controlled Switch Platform',
    src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
    content: (
      <>
        <p>
          Built a secure web dashboard that orchestrates an IoT switching hub so facilities teams can stage lighting and power loads from anywhere.
        </p>
        <ul className="space-y-2 text-zinc-600 dark:text-zinc-300">
          <li className="flex gap-3">
            <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-teal-500" />
            Optimized schedules with MQTT feedback loops that reduced idle energy consumption by 18% in pilot tests.
          </li>
          <li className="flex gap-3">
            <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-teal-500" />
            Designed safety interlocks and overrides for on-site technicians using responsive web components.
          </li>
        </ul>
      </>
    ),
  },
  {
    category: 'Human-Centered Design',
    title: 'Barnyard Beats Learning Cube',
    src: 'https://images.unsplash.com/photo-1516632664305-eda5ebf75a32?q=80&w=1600&auto=format&fit=crop',
    content: (
      <>
        <p>
          Engineered a durable, preschool-proof sound cube with custom PCBs and capacitive animal panels that teach cause-and-effect.
        </p>
        <ul className="space-y-2 text-zinc-600 dark:text-zinc-300">
          <li className="flex gap-3">
            <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-fuchsia-500" />
            Embedded audio and haptic cues delighted students during Quartz Hill Elementary demo day.
          </li>
          <li className="flex gap-3">
            <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-fuchsia-500" />
            Documented fabrication process and curriculum tie-ins for teachers adopting the kit.
          </li>
        </ul>
      </>
    ),
  },
  {
    category: 'Industrial Robotics',
    title: 'ROS Motor Control Experiments',
    src: 'https://images.unsplash.com/photo-1580894897200-7e600bf44184?q=80&w=1600&auto=format&fit=crop',
    content: (
      <>
        <p>
          Prototyped ROS2 pipelines at Master Linque Automation to choreograph ABB and FANUC arms with mixed servo and stepper stacks.
        </p>
        <ul className="space-y-2 text-zinc-600 dark:text-zinc-300">
          <li className="flex gap-3">
            <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-sky-500" />
            Integrated encoder, IMU, and force-torque sensing for adaptive grip tuning and collision awareness.
          </li>
          <li className="flex gap-3">
            <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-sky-500" />
            Authored deployment playbooks that shortened cell bring-up time by 30% for the automation team.
          </li>
        </ul>
      </>
    ),
  },
];

function Project() {
  const cards = projectCards.map((card, index) => (
    <Card key={card.title} card={card} index={index} layout />
  ));

  return (
    <section className="w-full px-4 py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
        <div className="text-center">
          <p className="font-mono text-sm uppercase tracking-[0.4em] text-zinc-200">Spotlight</p>
          <h2 className="mt-3 text-3xl font-semibold text-white drop-shadow-lg md:text-5xl">
            Prototypes that connect robotics research to real environments.
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-zinc-100/80">
            Swipe through the systems I am most proud of—from connected infrastructure to industrial arm experiments—and explore the impact hidden behind each build.
          </p>
        </div>

        <Carousel items={cards} className="mx-auto w-full max-w-5xl" />
      </div>
    </section>
  );
}

export default Project;
