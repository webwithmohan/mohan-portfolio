<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All personal content (name, bio, links, skills, projects, timeline, stats, testimonials, SEO text) lives in `src/data/portfolio.ts`; components read from it and hold no copy of their own. Why: the owner edits one file.
- Portfolio sections are components in `src/components/portfolio/`; shared animation helpers (Reveal, Magnetic, TiltCard, Counter, SectionHeading) live in `motion-primitives.tsx`. Why: one place for motion behaviour and reduced-motion handling.
- Animations use Framer Motion inside the page-level `MotionConfig reducedMotion="user"`; anything on a timer checks `prefers-reduced-motion` itself. Why: the site must respect reduced motion.
- Colours, gradients and glass effects are tokens/utilities in `src/styles.css` (`glass`, `text-gradient`, `bg-gradient-brand`); dark is the default theme via the `dark` class on `<html>`. Why: both themes stay consistent.
- Contact messages are validated with `src/lib/contact-schema.ts` and saved by the `submitContact` server function into `contact_submissions` with server credentials; visitors get no direct table access. Why: submissions are private.
