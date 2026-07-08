import { projects } from "@/lib/projects";

export default function Hero() {
  const projectCount = projects.length;

  return (
    <section id="top" className="bg-grid relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 pb-20 pt-24 sm:pt-32">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
          Software &amp; Engineering
        </p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
          I build software and engineering systems, from web apps to embedded
          firmware.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-gray-400">
          Aerospace engineer and full-stack developer. I work across the stack:
          AI-powered products, robotics and computer vision, real-time embedded
          control, and aircraft systems analysis.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg hover:bg-white transition-colors"
          >
            View {projectCount} projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-white hover:border-accent transition-colors"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
