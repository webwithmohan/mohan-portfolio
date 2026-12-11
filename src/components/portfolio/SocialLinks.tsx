import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import { socials, type SocialIcon } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const icons: Record<SocialIcon, typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  email: Mail,
};

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {socials.map((s) => {
        const Icon = icons[s.icon];
        const external = s.href.startsWith("http");
        return (
          <li key={s.label}>
            <a
              href={s.href}
              aria-label={s.label}
              {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
              className="grid size-11 place-items-center rounded-full glass text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-brand-cyan/50 hover:text-foreground"
            >
              <Icon className="size-4.5" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
