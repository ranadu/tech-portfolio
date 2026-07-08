import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import { CATEGORIES, CAT_SLUG, projectsByCategory } from "@/lib/projects";

export default function Home() {
  return (
    <>
      <div className="bg-fx">
        <div className="grid" />
        <div className="blob a" />
        <div className="blob b" />
        <div className="blob c" />
      </div>

      <Nav />
      <main id="top">
        <Hero />
        <Work />

        <section className="block about" id="about">
          <div className="wrap">
            <p className="kicker">02 &mdash; about</p>
            <h2>Where software meets hardware</h2>
            <div className="about-grid">
              <div>
                <p>
                  I am an aerospace engineer who builds software. That mix shows
                  up in my work: I care about{" "}
                  <strong>correctness and load paths</strong> as much as clean
                  interfaces and shipping fast.
                </p>
                <p>
                  On the software side I build full-stack products with React,
                  Next.js, and Flutter, backed by Postgres and integrated with AI
                  models and payments. On the systems side I write{" "}
                  <strong>embedded C</strong> for real-time sensor fusion,
                  simulate distributed avionics networks, and program industrial
                  controllers.
                </p>
                <p>
                  I like problems where software touches the real world: robots
                  that react to people, filters that track attitude in real time,
                  and control logic that has to fail safe.
                </p>
              </div>
              <div className="focus">
                <h3>Focus areas</h3>
                <ul>
                  {CATEGORIES.map((c) => (
                    <li key={c} data-slug={CAT_SLUG[c]}>
                      <span className="fdot" />
                      <span className="fname">{c}</span>
                      <span className="muted">{projectsByCategory(c).length}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="block contact" id="contact">
          <div className="wrap">
            <p className="kicker">03 &mdash; contact</p>
            <h2>Let&apos;s build something.</h2>
            <p className="sub">
              Open to software and engineering roles. The fastest way to reach me
              is email.
            </p>
            <div className="cta">
              <a href="mailto:robanadu@gmail.com" className="btn btn-primary">
                robanadu@gmail.com
              </a>
              <a
                href="https://github.com/ranadu"
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                github.com/ranadu
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} Robert Anadu</span>
          <span>Designed &amp; built from scratch</span>
        </div>
      </footer>
    </>
  );
}
