import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-glass-border px-5 py-10">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <p className="min-w-0 text-sm text-muted-foreground">
          <span className="font-display font-semibold text-foreground">{profile.name}.</span>{" "}
          Designed and built with care in {profile.location}.
        </p>
        <button
          type="button"
          onClick={() => {
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
          }}
          className="inline-flex shrink-0 items-center gap-2 rounded-full glass px-4 py-2.5 text-sm font-medium transition-transform hover:-translate-y-1"
        >
          Back to top
          <ArrowUp className="size-4" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
