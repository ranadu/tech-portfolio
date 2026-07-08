"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, projects, type Category } from "@/lib/projects";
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
    <section id="work" className="mx-auto max-w-5xl px-6 py-20">
      <div className="mb-10">
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Selected work
        </h2>
        <p className="mt-2 text-gray-400">
          A cross-section of what I have built. Filter by area.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={
              "rounded-full border px-4 py-1.5 text-sm transition-colors " +
              (active === f
                ? "border-accent bg-accent/10 text-accent"
                : "border-border text-gray-400 hover:text-white")
            }
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {visible.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  );
}
