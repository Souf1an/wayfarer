import { z } from "zod";
import { packageBases } from "@/content/packages/base";

export const UNDECIDED = "undecided";
export const packageChoices: string[] = [...packageBases.map((p) => p.id), UNDECIDED];

/** Shared by the form and the route handler. Messages are translation keys. */
export const inquirySchema = z.object({
  name: z.string("name").trim().min(2, "name").max(100, "name"),
  email: z.string("email").trim().max(254, "email").pipe(z.email("email")),
  package: z.string("package").refine((v) => packageChoices.includes(v), "package"),
  dates: z.string("dates").trim().min(3, "dates").max(120, "dates"),
  travellers: z.coerce.number("travellers").int("travellers").min(1, "travellers").max(12, "travellers"),
  message: z.string("message").trim().max(2000, "message").default(""),
});

export type Inquiry = z.infer<typeof inquirySchema>;
export type InquiryField = keyof Inquiry;

export function fieldErrors(error: z.ZodError): Partial<Record<InquiryField, string>> {
  const result: Partial<Record<InquiryField, string>> = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as InquiryField;
    result[field] ??= field;
  }
  return result;
}
