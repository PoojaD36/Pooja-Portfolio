
"use client";

import { motion } from "motion/react";
import {
  BriefcaseBusiness,
  Database,
  Workflow,
  GraduationCap,
} from "lucide-react";

const highlights = [
  {
    title: "Backend Development",
    description: "PHP, Laravel and REST API development.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Database Management",
    description: "MySQL, PostgreSQL and query optimization.",
    icon: Database,
  },
  {
    title: "Business Workflows",
    description: "HRMS, attendance, payroll and healthcare applications.",
    icon: Workflow,
  },
  {
    title: "Continuous Learning",
    description: "Expanding my backend skills with NestJS and TypeScript.",
    icon: GraduationCap,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="container-custom py-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        {/* Section heading */}
        <div className="mb-12">
          <p className="font-semibold tracking-widest text-accent">
            GET TO KNOW ME
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            About Me
          </h2>
        </div>

        {/* Introduction */}
        <div className="grid gap-12 lg:grid-cols-2">

          <div>
            <h3 className="text-2xl font-semibold leading-relaxed">
              I enjoy building reliable backend systems
              and solving real-world business problems.
            </h3>

            <p className="mt-6 leading-8 text-[var(--muted)]">
              I'm a backend-focused developer with hands-on
              experience in PHP and Laravel. I develop and
              maintain REST APIs and business applications,
              working with database design, authentication,
              data processing and complex workflows.
            </p>

            <p className="mt-4 leading-8 text-[var(--muted)]">
              My professional experience includes HRMS and
              healthcare applications, where I've worked on
              employee management, attendance, timesheets,
              recruitment, payroll-related features and
              document workflows.
            </p>

            <p className="mt-4 leading-8 text-[var(--muted)]">
              Alongside Laravel, I'm expanding my backend
              expertise with NestJS and TypeScript. I enjoy
              learning new technologies and writing clean,
              maintainable code.
            </p>
          </div>

          {/* Highlight cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  whileHover={{ y: -5 }}
                  className="portfolio-card p-6"
                >
                  <Icon
                    size={30}
                    className="mb-5 text-accent"
                  />

                  <h3 className="font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </motion.div>
    </section>
  );
}
