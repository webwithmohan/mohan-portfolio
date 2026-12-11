import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

const valid = { name: "Priya", email: "priya@example.com", message: "Hello, I'd like a website." };

describe("contact form validation", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects an empty name", () => {
    expect(contactSchema.safeParse({ ...valid, name: " " }).success).toBe(false);
  });
  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "priya@" }).success).toBe(false);
  });
  it("rejects an empty or too long message", () => {
    expect(contactSchema.safeParse({ ...valid, message: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "a".repeat(1001) }).success).toBe(false);
  });
});
