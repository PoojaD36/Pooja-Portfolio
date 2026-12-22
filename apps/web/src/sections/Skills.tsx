
"use client";

import { motion } from "motion/react";
import {
  Server,
  Database,
  Workflow,
  Code2,
} from "lucide-react";

const skillCategories = [
  {
    title: "Backend Development",
    description: "Building APIs and backend application logic.",
    icon: Server,
    level: "Professional experience",
    skills: [
      "PHP",
      "Laravel",
      "REST APIs",
      "Eloquent ORM",
      "Authentication & Authorization",
      "Validation",
      "Queues & Jobs",
    ],
  },
  {
    title: "Databases",
    description: "Managing data and optimizing database operations.",
    icon: Database,
    level: "Professional experience",
    skills: [
      "MySQL",
      "PostgreSQL",
      "SQL",
      "Database Design",
      "Migrations",
      "Query Optimization",
    ],
  },
  {
    title: "Integrations & Workflows",
    description: "Developing business workflows and integrations.",
    icon: Workflow,
    level: "Professional experience",
    skills: [
      "Excel Import / Export",
      "PDF Generation",
      "Document Workflows",
      "Email Integration",
      "Third-party APIs",
    ],
  },
  {
    title: "Modern Backend Stack",
    description: "Exploring modern backend development technologies.",
    icon: Code2,
    level: "Additional project experience",
    skills: [
      "NestJS",
      "TypeScript",
      "Prisma",
      "Swagger / OpenAPI",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="container-custom py-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        {/* Section heading */}
        <div className="mb-12">
          <p className="font-semibold tracking-widest text-accent">
            WHAT I WORK WITH
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Technical Skills
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-[var(--muted)]">
            Technologies and tools I use to build reliable
            backend applications, manage databases and
            develop scalable business solutions.
          </p>
        </div>

        {/* Skill cards */}
        <div className="grid gap-5 md:grid-cols-2">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -5 }}
                className="portfolio-card p-6 md:p-8"
              >
                {/* Card heading */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface)] text-accent">
                      <Icon size={25} />
                    </div>

                    <h3 className="text-xl font-semibold">
                      {category.title}
                    </h3>

                    <p className="mt-2 text-sm text-[var(--muted)]">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Experience label */}
                <div className="mt-5">
                  <span className="rounded-full bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--muted)]">
                    {category.level}
                  </span>
                </div>

                {/* Skills list */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[var(--card-border)] px-3 py-2 text-sm transition-colors hover:border-[var(--accent)] hover:text-accent"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
