
import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";

// Public by design: anyone may send a message. Input is validated, and the row is
// written with server credentials so visitors never get read access to the table.
export const submitContact = createServerFn({ method: "POST" })
  .validator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );

    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      name: data.name,
      email: data.email,
      message: data.message,
    });

    if (error) {
      console.error("contact_submissions insert failed:", error.message);
      return { ok: false as const };
    }

    return { ok: true as const };
  });
