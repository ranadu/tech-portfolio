"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, CAT_SLUG, projects, type Category } from "@/lib/projects";
import ProjectCard from "./ProjectCard";

type Filter = "All" | Category;

const FILTERS: Filter[] = ["All", ...CATEGORIES];

export default function Work() {
  const [active, setActive] = useState<Filter>("All");

  const visible = useMemo(() => {
    if (active === "All") return projects;
    return projects.filter((p) => p.category === active);
  }, [active]);

  return (
    <section className="block" id="work">
      <div className="wrap">
        <p className="kicker">01 &mdash; selected work</p>
        <h2>Things I have built</h2>
        <p className="sub">
          A cross-section across software, robotics, and hardware. Filter by area.
        </p>

        <div className="filters">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={"filter" + (active === f ? " active" : "")}
              data-slug={f === "All" ? undefined : CAT_SLUG[f]}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid">
          {visible.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
