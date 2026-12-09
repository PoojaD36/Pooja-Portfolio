
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { projects } from "@/data/projects";

type ProjectFilter = "All" | "Professional" | "Personal";

const filters: ProjectFilter[] = [
  "All",
  "Professional",
  "Personal",
];

export default function Projects() {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilter>("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.type === activeFilter
        );

  return (
    <section
      id="projects"
      className="container-custom py-20"
    >
      <div className="mb-12">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-accent mb-3 text-sm font-semibold uppercase tracking-widest"
        >
          My Work
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Projects & Experience
        </motion.h2>

        <p className="mt-4 max-w-2xl text-[var(--muted)]">
          A selection of professional projects and personal
          work where I've applied my backend development skills.
        </p>
      </div>

      {/* Project Filters */}
      <div className="mb-8 flex flex-wrap gap-3">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full border px-5 py-2 text-sm font-medium transition-all duration-200 ${
              activeFilter === filter
                ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                : "border-[var(--card-border)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Project Cards */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.title}
              layout
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{
                duration: 0.35,
                delay: index * 0.06,
              }}
              whileHover={{ y: -5 }}
              className="portfolio-card flex h-full flex-col p-6"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {project.type}
                </span>

                <span className="rounded-full bg-[var(--surface)] px-3 py-1 text-xs text-[var(--muted)]">
                  {project.category}
                </span>
              </div>

              <h3 className="mb-3 text-xl font-bold">
                {project.title}
              </h3>

              <p className="mb-6 flex-1 text-sm leading-7 text-[var(--muted)]">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md bg-[var(--surface)] px-3 py-1.5 text-xs font-medium"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
