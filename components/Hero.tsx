import { projects, uniqueStack, CATEGORIES } from "@/lib/projects";
import Arrow from "./Arrow";

export default function Hero() {
  const marquee = [...uniqueStack, ...uniqueStack];

  return (
    <section className="hero">
      <div className="wrap">
        <div>
          <span className="avail">
            <span className="pulse" />
            Available for software &amp; engineering roles
          </span>
          <h1>
            Software that meets the <span className="grad">physical world.</span>
          </h1>
          <p className="lede">
            Aerospace engineer and full-stack developer. I ship AI-powered
            products, computer-vision robotics, real-time embedded firmware, and
            aircraft systems, end to end.
          </p>
          <div className="cta">
            <a href="#work" className="btn btn-primary">
              View {projects.length} projects <Arrow />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
          </div>
          <div className="stats">
            <div className="stat">
              <div className="n">{projects.length}</div>
              <div className="l">Shipped projects</div>
            </div>
            <div className="stat">
              <div className="n">{CATEGORIES.length}</div>
              <div className="l">Disciplines</div>
            </div>
            <div className="stat">
              <div className="n">{uniqueStack.length}+</div>
              <div className="l">Technologies</div>
            </div>
          </div>
        </div>

        <div className="code" aria-hidden="true">
          <div className="bar">
            <i className="r" />
            <i className="y" />
            <i className="g" />
            <span>engineer.ts</span>
          </div>
          <pre>
            <span className="k">const</span> <span className="p">robert</span> = {"{"}
            {"\n"}  <span className="f">role</span>:{" "}
            <span className="s">&quot;Aerospace + Software Engineer&quot;</span>,
            {"\n"}  <span className="f">builds</span>: [
            {"\n"}    <span className="s">&quot;full-stack apps&quot;</span>,
            {"\n"}    <span className="s">&quot;CV robotics&quot;</span>,
            {"\n"}    <span className="s">&quot;embedded firmware&quot;</span>,
            {"\n"}    <span className="s">&quot;flight systems&quot;</span>,
            {"\n"}  ],
            {"\n"}  <span className="f">stack</span>: [
            <span className="s">&quot;TypeScript&quot;</span>,{" "}
            <span className="s">&quot;React&quot;</span>,{" "}
            <span className="s">&quot;Python&quot;</span>,{" "}
            <span className="s">&quot;C&quot;</span>],
            {"\n"}  <span className="f">status</span>:{" "}
            <span className="s">&quot;shipping&quot;</span>,
            {"\n"}
            {"};"}
            {"\n\n"}
            <span className="c">// let&apos;s build something.</span>
            {"\n"}
            <span className="p">robert</span>.<span className="f">contact</span>();{" "}
            <span className="c">// robanadu@gmail.com</span>
          </pre>
        </div>
      </div>

      <div className="marquee">
        <div className="track">
          {marquee.map((s, idx) => (
            <span key={idx}>
              {s}
              {idx < marquee.length - 1 && <span className="sep"> / </span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
