# Thiru Portfolio Studio

Build a modern, professional personal portfolio website for "Thiru", a 20-year-old developer and designer. Make it feel like a premium, award-winning portfolio.



DESIGN



Dark theme (near-black background), subtle gradient accents (indigo to cyan to pink), glassmorphism cards, generous spacing, large confident typography (Space Grotesk for headings, Inter for body).

Fully responsive (mobile, tablet, desktop), smooth 60fps animations, respect prefers-reduced-motion.

ANIMATIONS



Short loading screen with a name reveal, then a curtain-wipe into the site.

Hero: big headline with word-by-word text reveal, animated gradient mesh background that subtly follows the mouse, floating 3D-style glass shapes, and a typing effect cycling roles (Full-Stack Developer, UI Designer, Problem Solver).

Custom cursor glow that follows the mouse (desktop only).

Scroll-triggered fade/slide-in for every section, parallax on background shapes, animated skill bars and animated number counters.

Magnetic buttons, card tilt and spotlight hover effects, smooth hover transitions, scroll progress bar at top.

Floating glass navbar with active-section highlight and a mobile slide-in menu.

Use Framer Motion for animations.

SECTIONS



Navbar: logo "Thiru", links (About, Skills, Projects, Experience, Contact), "Hire me" button, dark/light toggle.

Hero: greeting, headline "I build fast, beautiful things for the web.", short intro, CTA buttons (View projects, Download CV), social icons (GitHub, LinkedIn, Instagram, Email).

About: short bio, profile photo placeholder with animated frame, quick facts (location: Tamil Nadu, India; open to internships and freelance).

Skills: grouped cards for Frontend (React, TypeScript, Tailwind), Backend and Cloud (Node.js, Firebase, Supabase), Design (Figma, UI/UX), Tools (Git, VS Code), with animated progress.

Projects: 4 to 6 project cards in a bento-style grid with image, title, description, tech tags, live and GitHub links, hover zoom and reveal. Use realistic sample projects (e.g. a Firebase notes app with Google sign-in, an e-commerce UI, a weather dashboard, a student result tracker).

Experience and Education: animated vertical timeline.

Stats: animated counters (projects built, technologies, cups of chai, lines of code).

Testimonials: auto-sliding carousel.

Contact: glass form (name, email, message) with validation and success toast, plus email, location and social links.

Footer: minimal, with back-to-top button.

QUALITY



Reusable components, clean structure, realistic copy (no lorem ipsum), accessible (semantic HTML, alt text, focus states), good SEO meta tags, and put all personal content (name, bio, links, projects, skills) in one data file so it is easy to edit.

Great brief — I'm starting on Thiru's portfolio now: dark premium look, all the animations, and one easy-to-edit content file.



The portfolio is only partly built: credits ran out before I could finish, and nothing has been checked in the running preview yet.



In place so far



Dark theme with a light toggle, the indigo–cyan–pink accents, glass cards, and Space Grotesk and Inter.

Loading screen with the name reveal and curtain wipe.

Floating navbar with active-section highlight and a mobile slide-in menu.

Hero with the word-by-word headline, mouse-following background, floating glass shapes, typing roles, buttons and social icons.

About section with the animated photo placeholder and quick facts.

Cursor glow and the scroll progress bar.

One content file holding the name, bio, links, skills, projects, timeline, stats and testimonials.

Five generated project images, saved but not yet shown on the page.

Not built yet



Skills, Projects, Experience, Stats, Testimonials, Contact form and Footer are not on the page. Their content is written, and the navbar links to them already, so those links lead nowhere for now.

The contact form itself is missing. The storage for messages is set up in Lovable Cloud, but untested.

"Download CV" has no file behind it yet.

The email address, social links, project links, work history, stats and testimonials are sample content I made up. Send me the real ones when you have them.



Continuing needs available credits. Once you have them, tell me to carry on and I'll finish the remaining sections and test everything.



One condition enaku ella link um work aganum like skills project experience contact with demo data

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/2eed7941-e26f-4cce-b6cf-e108322c8e5a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
