import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Mail, MapPin, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { profile } from "@/data/portfolio";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { Magnetic, Reveal, SectionHeading } from "./motion-primitives";
import { SocialLinks } from "./SocialLinks";

type Errors = Partial<Record<keyof ContactInput, string>>;
const empty: ContactInput = { name: "", email: "", message: "" };

const fieldClass =
  "w-full rounded-2xl border border-input bg-foreground/5 px-4 py-3.5 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-brand-cyan focus:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40 aria-invalid:border-destructive";

export function Contact() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const send = useServerFn(submitContact);

  const mutation = useMutation({
    mutationFn: (input: ContactInput) => send({ data: input }),
    onSuccess: (result) => {
      if (result.ok) {
        toast.success("Message sent!", {
          description: "Thanks for writing. Your message has been saved.",
        });
        setValues(empty);
      } else {
        toast.error("Couldn't send your message", { description: "Please try again in a moment." });
      }
    },
    onError: () => {
      toast.error("Couldn't send your message", { description: "Please try again in a moment." });
    },
  });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "email" || key === "message") && !next[key]) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  };

  const set = (key: keyof ContactInput) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors(({ [key]: _removed, ...rest }) => rest);
  };

  return (
    <section id="contact" className="relative px-5 py-24 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something."
          description="Have an internship, a freelance project or just an idea? Send a message."
        />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Reveal className="h-full">
            <div className="flex h-full flex-col gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center gap-4 rounded-3xl glass p-6 transition-colors hover:border-brand-cyan/50"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground">
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    Email
                  </span>
                  <span className="block truncate font-display text-lg font-semibold">
                    {profile.email}
                  </span>
                </span>
              </a>
              <div className="flex items-center gap-4 rounded-3xl glass p-6">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs tracking-[0.2em] text-muted-foreground uppercase">
                    Location
                  </span>
                  <span className="block font-display text-lg font-semibold">{profile.location}</span>
                </span>
              </div>
              <div className="flex-1 rounded-3xl glass p-6">
                <p className="flex items-center gap-2.5 text-sm font-medium">
                  <span className="size-2 rounded-full bg-brand-cyan" aria-hidden="true" />
                  {profile.availability}
                </p>
                <p className="mt-3 text-sm text-muted-foreground">Or find me here:</p>
                <SocialLinks className="mt-4" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              noValidate
              aria-label="Contact form"
              className="rounded-[2rem] glass p-6 sm:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="contact-name" label="Name" error={errors.name}>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    placeholder="Your name"
                    value={values.name}
                    onChange={(e) => set("name")(e.target.value)}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={fieldClass}
                  />
                </Field>
                <Field id="contact-email" label="Email" error={errors.email}>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={255}
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => set("email")(e.target.value)}
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={fieldClass}
                  />
                </Field>
              </div>
              <div className="mt-5">
                <Field id="contact-message" label="Message" error={errors.message}>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    maxLength={1000}
                    placeholder="Tell me a little about your project"
                    value={values.message}
                    onChange={(e) => set("message")(e.target.value)}
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    className={`${fieldClass} resize-y`}
                  />
                </Field>
              </div>
              <div className="mt-8">
                <Magnetic strength={0.2}>
                  <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-8 py-4 font-semibold text-primary-foreground shadow-glow transition-opacity disabled:opacity-60"
                  >
                    {mutation.isPending ? "Sending…" : "Send message"}
                    <Send className="size-4.5" aria-hidden="true" />
                  </button>
                </Magnetic>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
