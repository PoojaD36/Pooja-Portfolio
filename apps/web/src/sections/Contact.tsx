
"use client";

import { motion } from "motion/react";
import {
  Mail,
  Send,
  MapPin,
  Code2,
  Globe,
} from "lucide-react";

const contactDetails = [
  {
    label: "Email",
    value: "your-email@example.com",
    href: "mailto:your-email@example.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "Connect with me",
    href: "https://www.linkedin.com/",
    icon: Globe,
  },
  {
    label: "GitHub",
    value: "View my repositories",
    href: "https://github.com/",
    icon: Code2,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="container-custom py-20"
    >
      <div className="mb-12 text-center">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent"
        >
          Get In Touch
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl font-bold sm:text-4xl"
        >
          Let's Work Together
        </motion.h2>

        <p className="mx-auto mt-4 max-w-xl text-[var(--muted)]">
          I'm open to backend development opportunities
          and collaborations. Feel free to reach out!
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="portfolio-card p-6 sm:p-8"
        >
          <h3 className="mb-6 text-xl font-bold">
            Contact Information
          </h3>

          <div className="space-y-5">
            {contactDetails.map((detail) => {
              const Icon = detail.icon;

              return (
                <a
                  key={detail.label}
                  href={detail.href}
                  target={
                    detail.label === "Email"
                      ? undefined
                      : "_blank"
                  }
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-[var(--surface)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--surface)] text-accent">
                    <Icon size={20} />
                  </span>

                  <span>
                    <span className="block text-sm font-semibold">
                      {detail.label}
                    </span>
                    <span className="text-sm text-[var(--muted)]">
                      {detail.value}
                    </span>
                  </span>
                </a>
              );
            })}
          </div>

          <div className="mt-8 flex items-center gap-3 border-t border-[var(--card-border)] pt-6">
            <MapPin className="text-accent" size={20} />
            <span className="text-sm text-[var(--muted)]">
              India · Open to Remote Opportunities
            </span>
          </div>
        </motion.div>

        {/* Contact Message Form */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="portfolio-card p-6 sm:p-8"
        >
          <h3 className="mb-6 text-xl font-bold">
            Send Me a Message
          </h3>

          <form
            action="mailto:your-email@example.com"
            method="post"
            encType="text/plain"
            className="space-y-5"
          >
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium"
              >
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Enter your name"
                className="w-full rounded-lg border border-[var(--card-border)] bg-transparent px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium"
              >
                Your Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="Enter your email"
                className="w-full rounded-lg border border-[var(--card-border)] bg-transparent px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Write your message..."
                className="w-full resize-none rounded-lg border border-[var(--card-border)] bg-transparent px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
              />
            </div>

            <button
              type="submit"
              className="btn-primary w-full"
            >
              Send Message
              <Send size={16} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
