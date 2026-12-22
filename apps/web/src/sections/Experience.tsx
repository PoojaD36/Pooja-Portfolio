
"use client";

import { motion } from "motion/react";
import { BriefcaseBusiness, Code2 } from "lucide-react";

const experiences = [
  {
    role: "PHP Laravel Developer",
    company: "Unify Tech Solutions",
    period: "2025 – Present",
    type: "Backend Development",
    description:
      "Working on backend development for business applications, building REST APIs, implementing database-driven features and developing complex business workflows.",
    responsibilities: [
      "Developing REST APIs using PHP and Laravel.",
      "Building modules for HRMS, employee management, attendance, timesheets and recruitment.",
      "Working with MySQL and PostgreSQL databases, migrations and query optimization.",
      "Implementing payroll-related workflows, document management and Excel import/export.",
      "Integrating third-party APIs and handling backend business logic.",
    ],
    technologies: [
      "PHP",
      "Laravel",
      "MySQL",
      "PostgreSQL",
      "REST APIs",
      "Git",
    ],
  },
  {
    role: "WordPress Developer",
    company: "Creative Chroma",
    period: "2023 – 2025",
    type: "Web Development",
    description:
      "Worked on WordPress website development and implementation, contributing to website functionality and user-facing features.",
    responsibilities: [
      "Developing and maintaining WordPress websites.",
      "Implementing website features and customizations.",
      "Working with website layouts and functionality.",
    ],
    technologies: [
      "WordPress",
      "PHP",
      "HTML",
      "CSS",
      "JavaScript",
    ],
  },
  {
    role: "WordPress Developer / Graphic Designer",
    company: "PCL Housing Innovation",
    period: "2022 – 2023",
    type: "Web Development & Design",
    description:
      "Worked across WordPress development and graphic design, combining website implementation with visual design work.",
    responsibilities: [
      "Working on WordPress website development.",
      "Creating and maintaining website layouts.",
      "Contributing to graphic design and visual content.",
    ],
    technologies: [
      "WordPress",
      "PHP",
      "HTML",
      "CSS",
      "Graphic Design",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="container-custom py-20"
    >
      <div className="mb-14">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent"
        >
          Career Journey
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Professional Experience
        </motion.h2>

        <p className="mt-4 max-w-2xl text-[var(--muted)]">
          My professional journey, from web development
          and design to building backend applications.
        </p>
      </div>

      <div className="relative ml-3 space-y-10 border-l border-[var(--card-border)] pl-8 sm:ml-5 sm:pl-10">
        {experiences.map((experience, index) => (
          <motion.article
            key={experience.company}
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.6,
              delay: index * 0.12,
            }}
            className="portfolio-card relative p-6 sm:p-8"
          >
            {/* Timeline marker */}
            <span className="absolute -left-[42px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-4 border-[var(--background)] bg-[var(--accent)] sm:-left-[52px]">
            </span>

            <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <div className="mb-2 flex items-center gap-2 text-accent">
                  <BriefcaseBusiness size={18} />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    {experience.type}
                  </span>
                </div>

                <h3 className="text-xl font-bold">
                  {experience.role}
                </h3>

                <p className="mt-1 font-medium text-[var(--muted)]">
                  {experience.company}
                </p>
              </div>

              <span className="w-fit rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-medium">
                {experience.period}
              </span>
            </div>

            <p className="mb-5 text-sm leading-7 text-[var(--muted)]">
              {experience.description}
            </p>

            <div className="mb-6">
              <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <Code2 size={16} className="text-accent" />
                Key Responsibilities
              </h4>

              <ul className="space-y-2">
                {experience.responsibilities.map(
                  (responsibility) => (
                    <li
                      key={responsibility}
                      className="flex gap-3 text-sm leading-6 text-[var(--muted)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      {responsibility}
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {experience.technologies.map((technology) => (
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
      </div>
    </section>
  );
}
