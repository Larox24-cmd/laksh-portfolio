import React from 'react';
import BitmojiAnimation from '../ui/front-face';

const interests = [
  "Embedded systems & real-time control",
  "Industrial robotics & automation",
  "Mentoring first-year engineers",
  "Staying active with cricket and badminton",
];

function AboutMe() {
  return (
    <section className="w-full px-4 py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 rounded-3xl border border-zinc-200 bg-white/80 p-8 shadow-xl backdrop-blur dark:border-zinc-700 dark:bg-zinc-900/70 md:flex-row md:p-14">
        <div className="flex w-full flex-col items-center justify-center gap-6 md:w-1/3">
          <div className="w-36 drop-shadow-xl md:w-48">
            <BitmojiAnimation />
          </div>
          <div className="text-center font-mono text-sm uppercase tracking-[0.3em] text-teal-600 dark:text-teal-300">
            Robotics Student · Builder · Mentor
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-6">
          <div>
            <h2 className="font-mono text-sm uppercase tracking-[0.4em] text-zinc-500 dark:text-zinc-400">
              About Me
            </h2>
            <h3 className="mt-2 font-mono text-3xl font-semibold text-zinc-900 dark:text-zinc-50 md:text-4xl">
              Turning curiosity into practical robotic solutions.
            </h3>
          </div>

          <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-200">
            I’m <span className="font-semibold">Lakshanand Sugumar</span>, a sophomore pursuing a B.S.E. in Robotics Engineering at Arizona State University. My passion lives at the intersection of hardware and software—guiding interdisciplinary teams, integrating sensors and actuators, and delivering automation that makes a measurable impact.
          </p>

          <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-200">
            From developing PLC-driven automation cells to crafting custom PCB experiences for the classroom, I thrive when I can iterate quickly and share what I learn. Whether it’s refining ROS control loops, mentoring incoming engineers, or experimenting with new fabrication techniques, I’m committed to building systems that are both innovative and accessible.
          </p>

          <div>
            <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">A few things currently inspiring me:</h4>
            <ul className="mt-3 grid grid-cols-1 gap-3 text-zinc-700 dark:text-zinc-300 sm:grid-cols-2">
              {interests.map((interest) => (
                <li
                  key={interest}
                  className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50/70 px-4 py-3 text-sm font-medium shadow-sm dark:border-zinc-700 dark:bg-zinc-800/70"
                >
                  <span className="inline-flex h-2 w-2 rounded-full bg-teal-500" />
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
