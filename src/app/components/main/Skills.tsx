import React from 'react';

const skillCategories = [
  {
    title: 'Design & Modeling',
    items: ['SolidWorks', 'Rhino 3D', 'TinkerCAD', 'Unity', 'MATLAB', 'Cadence Allegro/OrCAD', 'KiCad'],
  },
  {
    title: 'Programming',
    items: ['C', 'C++', 'Python', 'SQL', 'HTML/CSS', 'React Native', 'Java', 'PLC Programming', 'G-code', 'Bash/Linux scripting'],
  },
  {
    title: 'Robotics & Embedded Systems',
    items: [
      'ROS2',
      'Gazebo',
      'PSoC Creator',
      'Arduino',
      'STM32',
      'Embedded C',
      'UART / I2C / SPI / PWM',
      'Motor Drivers',
      'Industrial Robotics (ABB, FANUC)',
      'PLC Systems',
      'Servo Drives',
      'Pneumatic/Hydraulic Actuators',
      'PID Control',
      'PCB Design & Fabrication',
      '3D Printing (FDM/PLA)',
      'CNC Basics',
    ],
  },
  {
    title: 'Sensors & Perception',
    items: ['IMU', 'Encoders', 'Force/Torque', 'Proximity', 'LiDAR', 'Cameras'],
  },
  {
    title: 'AI & Computing',
    items: ['CUDA', 'SYCL', 'TensorFlow', 'PyTorch', 'OpenCV', 'Computer Vision', 'Machine Learning', 'LLM Integration (Vertex AI, LangChain, Ollama)'],
  },
  {
    title: 'Tools & Collaboration',
    items: ['Git/GitHub', 'Microsoft Office', 'Soldering & Circuit Testing', 'Leadership & Mentorship'],
  },
];

function Skills() {
  return (
    <section className="w-full px-4 py-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <div className="text-center">
          <p className="font-mono text-sm uppercase tracking-[0.4em] text-zinc-500 dark:text-zinc-400">Capabilities</p>
          <h2 className="mt-3 text-3xl font-semibold text-zinc-900 dark:text-zinc-50 md:text-4xl">
            A toolkit built for hands-on robotics engineering.
          </h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">
            From CAD modeling to ROS-based control and AI acceleration, here’s a snapshot of the technologies I use to bring automation concepts to life.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="flex h-full flex-col gap-4 rounded-3xl border border-zinc-200 bg-white/80 p-6 shadow-lg backdrop-blur dark:border-zinc-700 dark:bg-zinc-900/70"
            >
              <h3 className="text-xl font-semibold text-teal-600 dark:text-teal-300">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-sm font-medium text-teal-700 dark:border-teal-700/60 dark:bg-teal-900/40 dark:text-teal-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
