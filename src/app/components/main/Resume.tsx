import React from 'react';

const contactDetails = [
  { label: 'Phone', value: '+1 (623) 268-8238', href: 'tel:+16232688238' },
  { label: 'Email', value: 'slakshanand1105@gmail.com', href: 'mailto:slakshanand1105@gmail.com' },
];

const highlights = [
  'Robotics-focused engineering student with hands-on experience in embedded systems, automation, and real-time programming.',
  'Known for guiding multidisciplinary teams, mentoring peers, and translating research into cost-efficient solutions.',
  'Comfortable operating across the stack—from CAD and PCB design to ROS/PLC integration and AI-enabled perception.',
];

function Resume() {
  return (
    <section className="w-full px-4 py-20">
      <div className="mx-auto grid w-full max-w-5xl gap-8 rounded-3xl border border-zinc-200 bg-white/80 p-10 shadow-xl backdrop-blur dark:border-zinc-700 dark:bg-zinc-900/70 md:p-16">
        <header className="space-y-3 text-center">
          <p className="font-mono text-sm uppercase tracking-[0.4em] text-zinc-500 dark:text-zinc-400">Resume Snapshot</p>
          <h2 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-50 md:text-4xl">LAKSHANAND SUGUMAR</h2>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-teal-700 dark:text-teal-200">
            {contactDetails.map((detail) => (
              <a
                key={detail.label}
                href={detail.href}
                className="rounded-full border border-transparent bg-teal-50 px-4 py-2 font-medium transition hover:border-teal-400 hover:bg-teal-100 dark:bg-teal-900/40"
              >
                <span className="font-semibold">{detail.label}:</span> {detail.value}
              </a>
            ))}
          </div>
        </header>

        <section className="space-y-4">
          <h3 className="text-left text-xl font-semibold text-teal-600 dark:text-teal-300">Professional Summary</h3>
          <ul className="space-y-3 text-left text-base leading-relaxed text-zinc-700 dark:text-zinc-200">
            {highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-teal-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <h3 className="text-left text-xl font-semibold text-teal-600 dark:text-teal-300">Education</h3>
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-800/70">
            <div className="flex flex-col gap-1 text-left">
              <h4 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">B.S.E., Engineering (Robotics)</h4>
              <p className="text-sm font-mono uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">Arizona State University · Mesa, AZ</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">Expected Graduation: May 2027</p>
              <p className="mt-3 text-base text-zinc-700 dark:text-zinc-200">
                Coursework and labs emphasize robotic kinematics, control systems, embedded development, and collaborative engineering projects tailored for next-generation automation careers.
              </p>
            </div>
          </div>
        </section>

        <footer className="flex flex-col gap-3 text-center text-sm text-zinc-500 dark:text-zinc-400">
          <p>Full resume available upon request—let’s connect to explore how I can contribute to your robotics initiatives.</p>
        </footer>
      </div>
    </section>
  );
}

export default Resume;
