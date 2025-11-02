"use client";

import React from 'react';
import { Button } from '@/components/ui/stateful-button';
import { FaLinkedinIn, FaGithub, FaEnvelope } from 'react-icons/fa';

const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lakshanand-sugumar', icon: <FaLinkedinIn /> },
  { label: 'GitHub', href: 'https://github.com/lakshanand', icon: <FaGithub /> },
  { label: 'Email', href: 'mailto:slakshanand1105@gmail.com', icon: <FaEnvelope /> },
];

function Contact() {
  const handleSendMessage = () =>
    new Promise((resolve) => {
      setTimeout(resolve, 2500);
    });

  return (
    <section className="w-full px-4 py-24">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 rounded-[36px] border border-white/20 bg-white/10 p-10 text-center shadow-[0_30px_120px_rgba(15,23,42,0.35)] backdrop-blur-xl">
        <div className="space-y-4">
          <p className="font-mono text-sm uppercase tracking-[0.4em] text-zinc-200">Let’s collaborate</p>
          <h2 className="text-3xl font-semibold text-white drop-shadow-lg md:text-5xl">
            Have a robotics challenge or idea?
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-zinc-100/80">
            I’m always up for conversations about automation, ROS, embedded systems, and how we can engineer playful, impactful experiences. Drop me a note and I’ll respond within a day.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-200">
            <a href="tel:+16232688238" className="rounded-full border border-white/40 px-4 py-2 transition hover:bg-white/10">
              +1 623 268 8238
            </a>
            <a href="mailto:slakshanand1105@gmail.com" className="rounded-full border border-white/40 px-4 py-2 transition hover:bg-white/10">
              slakshanand1105@gmail.com
            </a>
          </div>

          <Button onClick={handleSendMessage} className="px-8 py-3">
            Send message
          </Button>

          <div className="flex items-center justify-center gap-6 text-2xl text-white/80">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 transition hover:-translate-y-1 hover:bg-white/15"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
