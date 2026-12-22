
"use client";

import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Database,
  Server,
  Workflow,
  Code2,
} from "lucide-react";

const technologies = [
  "PHP",
  "Laravel",
  "MySQL",
  "PostgreSQL",
  "NestJS",
  "TypeScript",
  "Prisma",
];

const backendCards = [
  {
    title: "Backend APIs",
    description: "REST API development",
    icon: Server,
  },
  {
    title: "Databases",
    description: "SQL & database design",
    icon: Database,
  },
  {
    title: "Business Logic",
    description: "Complex workflows",
    icon: Workflow,
  },
  {
    title: "Development",
    description: "Laravel & NestJS",
    icon: Code2,
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="container-custom flex min-h-[80vh] items-center py-20 mt-10"
    >
      <div className="grid w-full items-center gap-14 lg:grid-cols-2">

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-5 font-semibold tracking-widest text-accent">
            BACKEND ENGINEER
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Hi, I'm
            <span className="text-accent ms-1">Pooja.</span>
          </h1>

          <h2 className="mt-4 text-2xl font-semibold md:text-3xl">
            I build reliable backend systems.
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-[var(--muted)]">
            Backend-focused developer specializing in PHP
            and Laravel, building REST APIs, database-driven
            applications and complex business workflows.
            Currently expanding my expertise with NestJS
            and TypeScript.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="btn-primary"
            >
              View My Projects
              <ArrowUpRight size={18} />
            </a>

            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--card-border)] px-6 py-3 font-semibold transition-colors hover:bg-[var(--surface)]"
            >
              Download CV
              <ArrowDown size={18} />
            </a>
          </div>

          {/* Technologies */}
          <div className="mt-10">
            <p className="mb-4 text-sm font-semibold text-[var(--muted)]">
              TECHNOLOGIES I WORK WITH
            </p>

            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--card-border)] px-3 py-2 text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Backend visual */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 gap-4"
        >
          {backendCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.4 + index * 0.15,
                }}
                whileHover={{ scale: 1.05, y: -6 }}
                className="portfolio-card flex min-h-44 flex-col justify-center p-6"
              >
                <Icon
                  size={30}
                  className="mb-5 text-accent"
                />

                <h3 className="font-semibold">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-[var(--muted)]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
