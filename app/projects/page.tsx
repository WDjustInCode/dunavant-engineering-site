"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { projects, ProjectCategory, projectsPageHeroImage } from "@/data/projects";
import Link from "next/link";

const categories: ("All" | ProjectCategory)[] = [
  "All",
  "Industrial",
  "Institutional",
  "Aviation",
  "Commercial",
  "Historical",
];

export default function ProjectsPage() {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      {/* HERO */}
      <section
        className="relative bg-stone-900 text-white py-20 overflow-hidden"
        style={{
          backgroundImage: `url('${projectsPageHeroImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center 60%",
        }}
      >
        <div className="absolute inset-0 bg-stone-950/70" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-orange-300 text-xs uppercase tracking-widest mb-3 font-body font-medium">
            Our Work
          </p>
          <h1 className="font-heading text-5xl md:text-6xl text-white mb-6 leading-none">
            Projects
          </h1>
          <p className="text-stone-300 text-lg max-w-2xl leading-relaxed font-body font-light">
            Industrial sites, institutional campuses, aviation pavements, and
            commercial projects across Southside Virginia — all civil site work,
            all by Dunavant.
          </p>
        </div>
      </section>

      {/* FILTER + GRID */}
      <section className="bg-stone-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter bar */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`font-heading text-xs uppercase tracking-widest px-4 py-2 border transition-colors ${
                  active === cat
                    ? "bg-orange-600 border-orange-600 text-white"
                    : "bg-white border-stone-300 text-stone-600 hover:border-orange-700 hover:text-orange-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Project grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {/* Disclaimer */}
          <p className="mt-10 text-stone-400 text-xs font-body text-center">
            Photos subject to client approval. Contact us for project references
            and additional portfolio details.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-stone-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-heading text-3xl text-white mb-2">
              Have a Project Like These?
            </h2>
            <p className="text-stone-400 font-body">
              Tell us about your scope and we&apos;ll be in touch.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 bg-orange-600 hover:bg-orange-500 text-white font-heading text-sm uppercase tracking-widest px-8 py-4 transition-colors"
          >
            Request a Bid
          </Link>
        </div>
      </section>
    </>
  );
}
