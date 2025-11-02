import React from 'react';

const projects = [
  {
    title: 'IoT-Controlled Switch Platform',
    timeframe: 'Personal Project',
    description:
      'Designed a full-stack web interface for remotely controlling and monitoring electrical switches through an IoT-enabled hub.',
    outcomes: [
      'Optimized switching schedules to improve energy efficiency for end users.',
      'Implemented secure device provisioning and live state feedback using MQTT messaging.',
    ],
    technologies: ['IoT', 'Web Development', 'Automation'],
  },
  {
    title: 'Barnyard Beats – Educational Sound Cube',
    timeframe: 'EGR 201 Final Project',
    description:
      'Built a custom PCB-powered interactive cube with tactile animal buttons that help preschoolers explore cause-and-effect through music and narration.',
    outcomes: [
      'Integrated microcontrollers, audio drivers, and durable enclosures suitable for classroom use.',
      'Piloted at Quartz Hill Elementary, earning enthusiastic feedback from teachers and students.',
    ],
    technologies: ['Custom PCB', 'Embedded C', 'User Experience Design'],
  },
  {
    title: 'ROS Motor Control Experiments',
    timeframe: 'Master Linque Automation Internship',
    description:
      'Prototyped ROS-based control routines to automate multi-step tasks on ABB and FANUC robotic arms while experimenting with servo and stepper motor selection.',
    outcomes: [
      'Implemented sensor feedback loops with encoders, IMUs, and force/torque sensors for responsive manipulation.',
      'Documented integration patterns that accelerated deployment for the automation team.',
    ],
    technologies: ['ROS2', 'PLC Programming', 'Industrial Robotics'],
  },
];

function Project() {
  return (
    <section className="w-full px-4 py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <div className="text-center">
          <p className="font-mono text-sm uppercase tracking-[0.4em] text-zinc-500 dark:text-zinc-400">Projects</p>
          <h2 className="mt-3 text-3xl font-semibold text-zinc-900 dark:text-zinc-50 md:text-4xl">
            Bringing robotics concepts to life with purposeful builds.
          </h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">
            Each project pairs rigorous engineering with real-world impact—from classroom-friendly learning tools to industrial automation experiments.
          </p>
        </div>

        <div className="grid gap-8">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col gap-4 rounded-3xl border border-zinc-200 bg-white/80 p-8 shadow-lg backdrop-blur transition hover:-translate-y-1 hover:shadow-2xl dark:border-zinc-700 dark:bg-zinc-900/70"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl font-semibold text-teal-600 dark:text-teal-300">{project.title}</h3>
                <span className="rounded-full border border-teal-200 bg-teal-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-teal-700 dark:border-teal-700/70 dark:bg-teal-900/40 dark:text-teal-200">
                  {project.timeframe}
                </span>
              </div>

              <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-200">{project.description}</p>

              <ul className="space-y-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {project.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3">
                    <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-teal-500" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Project;
