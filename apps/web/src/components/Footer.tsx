
import { Code2, Globe } from "lucide-react";
import CurrentYear from "./CurrentYear";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--card-border)]">
      <div className="container-custom flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-sm text-[var(--muted)]">
          © <CurrentYear /> Pooja. All rights reserved.
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-[var(--muted)] transition hover:text-accent"
          >
            <Code2 size={20} />
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[var(--muted)] transition hover:text-accent"
          >
            <Globe size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
