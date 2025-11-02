import React from 'react';

const highlights = [
  'Robotics-focused engineering student blending embedded systems, automation, and real-time programming.',
  'Lead multidisciplinary teams, mentor peers, and translate research into cost-efficient, human-centered solutions.',
  'Comfortable across the stack—from CAD and PCB design to ROS/PLC integration and AI-enabled perception.',
];

const focusAreas = [
  { label: 'Design & Build', items: ['SolidWorks', 'KiCad', 'CNC & 3D Printing', 'Rapid prototyping'] },
  { label: 'Control & Integration', items: ['ROS2', 'PLC Programming', 'Motor drivers', 'Sensor fusion'] },
  { label: 'AI & Compute', items: ['CUDA', 'TensorFlow', 'OpenCV', 'Vertex AI / LangChain'] },
];

function Resume() {
  return (
    <section className="w-full px-4 py-24">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 rounded-[36px] border border-white/20 bg-white/10 p-10 text-center shadow-[0_30px_120px_rgba(15,23,42,0.35)] backdrop-blur-xl md:p-16">
        <header className="space-y-4">
          <p className="font-mono text-sm uppercase tracking-[0.4em] text-zinc-200">Resume Snapshot</p>
          <h2 className="text-3xl font-semibold text-white drop-shadow-lg md:text-5xl">Lakshanand Sugumar</h2>
          <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold uppercase tracking-[0.3em] text-zinc-100/80">
            <a href="tel:+16232688238" className="rounded-full border border-white/30 px-4 py-2 transition hover:bg-white/15">
              +1 623 268 8238
            </a>
            <a href="mailto:slakshanand1105@gmail.com" className="rounded-full border border-white/30 px-4 py-2 transition hover:bg-white/15">
              slakshanand1105@gmail.com
            </a>
          </div>
        </header>

        <section className="space-y-5 text-left text-zinc-100/80">
          <h3 className="text-lg font-semibold uppercase tracking-[0.3em] text-zinc-100">Professional Summary</h3>
          <ul className="space-y-3 text-base leading-relaxed">
            {highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-teal-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-6 text-left text-zinc-100/80 md:grid-cols-2">
          <div className="space-y-3">
            <h3 className="text-lg font-semibold uppercase tracking-[0.3em] text-zinc-100">Education</h3>
            <div className="rounded-2xl border border-white/20 bg-white/5 p-6 backdrop-blur">
              <h4 className="text-2xl font-semibold text-white">B.S.E., Engineering (Robotics)</h4>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-200">Arizona State University · Mesa, AZ</p>
              <p className="text-sm text-zinc-200/80">Expected Graduation: May 2027</p>
              <p className="mt-4 text-sm leading-relaxed">
                Focused on robotic kinematics, mechatronics, embedded development, and collaborative engineering studios that emphasize human-centered design.
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-semibold uppercase tracking-[0.3em] text-zinc-100">Focus Areas</h3>
            <div className="grid gap-4">
              {focusAreas.map((area) => (
                <div key={area.label} className="rounded-2xl border border-white/20 bg-white/5 p-5 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-200">{area.label}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-sm text-zinc-100/90">
                    {area.items.map((item) => (
                      <span key={item} className="rounded-full border border-white/20 px-3 py-1">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="text-sm text-zinc-200/80">
          Full resume available upon request—let’s explore how my background can accelerate your robotics initiatives.
        </footer>
      </div>
    </section>
  );
}

export default Resume;
