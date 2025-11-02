import React from 'react';

type ExperienceItem = {
  role: string;
  organization: string;
  location: string;
  dates: string;
  bullets: string[];
};

const professionalExperience: ExperienceItem[] = [
  {
    role: 'Engineering Intern',
    organization: 'Arrow Coach Builder',
    location: 'Chennai, India',
    dates: 'May 2020 – June 2021',
    bullets: [
      'Mapped production workflows and material usage to uncover waste and capacity constraints.',
      'Collaborated with planning and production leads to deliver a 15% reduction in manufacturing costs.',
      'Designed an affordable mobile toilet prototype tailored for police field operations.',
    ],
  },
  {
    role: 'Engineering Intern',
    organization: 'Master Linque Automation',
    location: 'Chennai, India',
    dates: 'May 2024 – June 2024',
    bullets: [
      'Gained hands-on experience with pneumatic actuators, PLCs, servo drives, and stepper motors used in industrial robotics.',
      'Studied ABB and FANUC robotic arm kinematics to select motors that balanced precision and torque requirements.',
      'Implemented ROS-based control scripts, automating multi-step tasks with sensor feedback from encoders, IMUs, and force/torque sensors.',
    ],
  },
];

const leadershipExperience: ExperienceItem[] = [
  {
    role: 'Section Leader, ASU 101',
    organization: 'Arizona State University',
    location: 'Mesa, AZ',
    dates: 'Aug 2024 – Present',
    bullets: [
      'Facilitate collaborative learning environments for first-year engineering students.',
      'Partner with faculty to plan coursework and deliver activities that strengthen academic success.',
    ],
  },
  {
    role: 'C2 Camp Counsellor',
    organization: 'Arizona State University',
    location: 'Tempe, AZ',
    dates: 'Apr 2024 – Present',
    bullets: [
      'Coach incoming freshmen through immersive E2 camp experiences that highlight Fulton Schools culture.',
    ],
  },
  {
    role: 'FACE Assistant',
    organization: 'Arizona State University',
    location: 'Tempe, AZ',
    dates: 'Aug 2023 – May 2024',
    bullets: [
      'Developed a leadership profile while articulating the value of the Fulton Schools community to peers and visitors.',
    ],
  },
];

function ExperienceCard({ item }: { item: ExperienceItem }) {
  return (
    <article className="flex flex-col gap-4 rounded-3xl border border-zinc-200 bg-white/80 p-8 shadow-lg backdrop-blur dark:border-zinc-700 dark:bg-zinc-900/70">
      <header className="flex flex-col gap-1">
        <h3 className="text-xl font-semibold text-teal-600 dark:text-teal-300">{item.role}</h3>
        <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
          {item.organization} · {item.location}
        </p>
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-400">{item.dates}</p>
      </header>
      <ul className="space-y-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        {item.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3">
            <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-teal-500" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function Experience() {
  return (
    <section className="w-full px-4 py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
        <div className="text-center">
          <p className="font-mono text-sm uppercase tracking-[0.4em] text-zinc-500 dark:text-zinc-400">Experience</p>
          <h2 className="mt-3 text-3xl font-semibold text-zinc-900 dark:text-zinc-50 md:text-4xl">
            Blending industry internships with leadership on campus.
          </h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">
            I seek environments where I can learn quickly, deliver measurable impact, and mentor others—whether on the manufacturing floor or in the classroom.
          </p>
        </div>

        <div className="space-y-10">
          <section className="space-y-6">
            <h3 className="text-left text-2xl font-semibold text-teal-600 dark:text-teal-300">Professional Experience</h3>
            <div className="grid gap-6 md:grid-cols-2">
              {professionalExperience.map((item) => (
                <ExperienceCard key={item.organization} item={item} />
              ))}
            </div>
          </section>

          <section className="space-y-6">
            <h3 className="text-left text-2xl font-semibold text-teal-600 dark:text-teal-300">Leadership & Service</h3>
            <div className="grid gap-6 md:grid-cols-3">
              {leadershipExperience.map((item) => (
                <ExperienceCard key={`${item.role}-${item.dates}`} item={item} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}

export default Experience;
