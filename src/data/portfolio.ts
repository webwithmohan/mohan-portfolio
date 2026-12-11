/**
 * All personal content for the portfolio lives in this one file.
 * Edit the text, links, skills and projects here; the page updates itself.
 */
import notesImg from "@/assets/projects/notes.jpg";
import shopImg from "@/assets/projects/shop.jpg";
import weatherImg from "@/assets/projects/weather.jpg";
import resultsImg from "@/assets/projects/results.jpg";
import focusImg from "@/assets/projects/focus.jpg";

export const profile = {
  name: "Thiru",
  age: 20,
  title: "Developer & Designer",
  greeting: "Vanakkam, I'm Thiru",
  headline: "I build fast, beautiful things for the web.",
  /** Words in the headline that get the gradient treatment. */
  headlineAccents: ["fast,", "beautiful"],
  roles: ["Full-Stack Developer", "UI Designer", "Problem Solver"],
  intro:
    "A 20-year-old developer and designer from Tamil Nadu who cares about the details: quick load times, clean interfaces and code that is easy to come back to.",
  bio: [
    "I started with a second-hand laptop and a YouTube playlist on HTML. Three years later I design in Figma, build in React and TypeScript, and ship with Firebase and Supabase.",
    "I like projects where design and engineering meet: turning a rough idea into a clear layout, then into something real people can open on their phone and use without thinking.",
    "Away from the screen you'll find me with a cup of chai, sketching app ideas or helping juniors at my college coding club get their first project online.",
  ],
  location: "Tamil Nadu, India",
  availability: "Open to internships and freelance",
  email: "thiru@example.com",
  cvUrl: "/thiru-cv.pdf",
  facts: [
    { label: "Location", value: "Tamil Nadu, India" },
    { label: "Status", value: "Open to internships and freelance" },
    { label: "Focus", value: "React, TypeScript, UI design" },
    { label: "Languages", value: "Tamil, English" },
  ],
};

export type SocialIcon = "github" | "linkedin" | "instagram" | "email";

export const socials: { label: string; href: string; icon: SocialIcon }[] = [
  { label: "GitHub", href: "https://github.com/", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
  { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" },
  { label: "Email", href: `mailto:${profile.email}`, icon: "email" },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export const skillGroups = [
  {
    title: "Frontend",
    blurb: "Interfaces that feel instant and look sharp on any screen.",
    skills: [
      { name: "React", level: 90 },
      { name: "TypeScript", level: 82 },
      { name: "Tailwind CSS", level: 92 },
    ],
  },
  {
    title: "Backend & Cloud",
    blurb: "Sign-in, data and hosting without the heavy setup.",
    skills: [
      { name: "Node.js", level: 76 },
      { name: "Firebase", level: 84 },
      { name: "Supabase", level: 78 },
    ],
  },
  {
    title: "Design",
    blurb: "From wireframe to polished, consistent design systems.",
    skills: [
      { name: "Figma", level: 88 },
      { name: "UI/UX", level: 80 },
    ],
  },
  {
    title: "Tools",
    blurb: "The everyday kit that keeps work tidy and moving.",
    skills: [
      { name: "Git", level: 85 },
      { name: "VS Code", level: 94 },
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
};

export const projects: Project[] = [
  {
    title: "Jotly Notes",
    description:
      "A notes app with Google sign-in, colour-coded notebooks and real-time sync, so a note written on the laptop is on the phone a second later.",
    image: notesImg,
    imageAlt: "Jotly notes app showing a grid of colourful note cards in dark mode",
    tags: ["React", "Firebase", "Google Auth", "Firestore"],
    liveUrl: "https://example.com/",
    githubUrl: "https://github.com/",
  },
  {
    title: "Stride Store",
    description:
      "An e-commerce interface for a sneaker brand with product filters, a slide-in cart and a three-step checkout flow.",
    image: shopImg,
    imageAlt: "Stride Store sneaker shop with product cards and a cart drawer",
    tags: ["React", "TypeScript", "Tailwind"],
    liveUrl: "https://example.com/",
    githubUrl: "https://github.com/",
  },
  {
    title: "Skycast Dashboard",
    description:
      "A weather dashboard with city search, an hourly temperature chart and a seven-day forecast pulled from a live weather API.",
    image: weatherImg,
    imageAlt: "Skycast weather dashboard with temperature card and forecast chart",
    tags: ["React", "REST API", "Charts"],
    liveUrl: "https://example.com/",
    githubUrl: "https://github.com/",
  },
  {
    title: "GradeBook",
    description:
      "A student result tracker where teachers enter marks once and students see subject-wise grades, semester GPA and progress over time.",
    image: resultsImg,
    imageAlt: "GradeBook result tracker with marks table and GPA chart",
    tags: ["React", "Supabase", "Node.js", "PostgreSQL"],
    liveUrl: "https://example.com/",
    githubUrl: "https://github.com/",
  },
  {
    title: "Chai Break Timer",
    description:
      "A focus timer built around 25-minute sessions and proper chai breaks, with daily streaks and a tiny task list.",
    image: focusImg,
    imageAlt: "Chai Break focus timer with a large circular countdown",
    tags: ["TypeScript", "PWA", "Figma"],
    liveUrl: "https://example.com/",
    githubUrl: "https://github.com/",
  },
];

export const timeline = [
  {
    period: "2025 – Present",
    title: "Freelance Web Developer",
    place: "Self-employed · Remote",
    kind: "Work",
    description:
      "Design and build websites for local businesses and student startups, from the first Figma sketch to launch day.",
  },
  {
    period: "Summer 2025",
    title: "Frontend Developer Intern",
    place: "Pixel Forge Labs · Chennai",
    kind: "Work",
    description:
      "Rebuilt the customer dashboard in React and TypeScript and cut its first load time by nearly half.",
  },
  {
    period: "2024 – Present",
    title: "Design Lead, College Coding Club",
    place: "Campus community",
    kind: "Community",
    description:
      "Run weekly UI workshops and mentor first-year students through their first deployed project.",
  },
  {
    period: "2023 – 2027",
    title: "B.E. Computer Science and Engineering",
    place: "Engineering college · Tamil Nadu",
    kind: "Education",
    description:
      "Coursework in data structures, databases and web technologies, with a current CGPA of 8.7.",
  },
  {
    period: "2023",
    title: "Higher Secondary, Computer Science",
    place: "Tamil Nadu State Board",
    kind: "Education",
    description: "Finished school with distinction and wrote my first website the same summer.",
  },
];

export const stats = [
  { label: "Projects built", value: 24, suffix: "+" },
  { label: "Technologies", value: 15, suffix: "+" },
  { label: "Cups of chai", value: 1280, suffix: "" },
  { label: "Lines of code", value: 86000, suffix: "+" },
];

export const testimonials = [
  {
    quote:
      "Thiru took our rough idea and came back with a design we didn't have to change. The site was live in two weeks and loads instantly on mobile.",
    name: "Priya Raman",
    role: "Founder, Kovai Bakes",
  },
  {
    quote:
      "He asks the right questions before writing any code. Our dashboard is easier to use now, and the handover notes were better than most seniors write.",
    name: "Arun Kumar",
    role: "Engineering Mentor, Pixel Forge Labs",
  },
  {
    quote:
      "Working with Thiru on the club website was easy. He explains design choices clearly and always delivers what he says he will.",
    name: "Meena Subramanian",
    role: "President, College Coding Club",
  },
  {
    quote:
      "Our result tracker used to be a spreadsheet nightmare. Thiru turned it into a simple app the whole staff room could use on day one.",
    name: "S. Venkatesh",
    role: "Head of Department, Computer Science",
  },
];

export const seo = {
  title: "Thiru — Developer & Designer from Tamil Nadu",
  description:
    "Portfolio of Thiru, a 20-year-old full-stack developer and UI designer building fast, beautiful web apps with React, TypeScript, Firebase and Supabase.",
};
