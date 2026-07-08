import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import { CATEGORIES, projectsByCategory } from "@/lib/projects";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />

        <section id="about" className="border-t border-border bg-surface/30">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              About
            </h2>
            <div className="mt-6 grid gap-10 md:grid-cols-[2fr_1fr]">
              <div className="space-y-4 text-gray-400">
                <p>
                  I am an aerospace engineer who builds software. That mix shows
                  up in my work: I care about correctness and load paths as much
                  as clean interfaces and shipping fast.
                </p>
                <p>
                  On the software side I build full-stack products with React,
                  Next.js, and Flutter, backed by Postgres and integrated with
                  AI models and payments. On the systems side I write embedded C
                  for real-time sensor fusion, simulate distributed avionics
                  networks, and program industrial controllers.
                </p>
                <p>
                  I like problems where software meets the physical world:
                  robots that react to people, filters that track attitude in
                  real time, and control logic that has to fail safe.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500">
                  Focus areas
                </h3>
                <ul className="mt-4 space-y-3">
                  {CATEGORIES.map((c) => (
                    <li key={c} className="flex items-baseline justify-between gap-2">
                      <span className="text-gray-300">{c}</span>
                      <span className="text-sm text-gray-600">
                        {projectsByCategory(c).length}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-5xl px-6 py-24 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Let&apos;s talk
          </h2>
          <p className="mx-auto mt-3 max-w-md text-gray-400">
            Open to software and engineering roles. The fastest way to reach me
            is email.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:robanadu@gmail.com"
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg hover:bg-white transition-colors"
            >
              robanadu@gmail.com
            </a>
            <a
              href="https://github.com/ranadu"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-white hover:border-accent transition-colors"
            >
              github.com/ranadu
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-8 text-sm text-gray-600">
          © {new Date().getFullYear()} Robert Anadu. Built with Next.js and
          Tailwind CSS.
        </div>
      </footer>
    </>
  );
}
