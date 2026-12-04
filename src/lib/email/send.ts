import "server-only";
import { Resend } from "resend";
import { en } from "@/content/packages/en";
import type { PackageId } from "@/content/types";
import { UNDECIDED, type Inquiry } from "../inquiry-schema";
import { inquiryEmail } from "./template";

export type SendResult = "sent" | "not_configured" | "delivery_failed";

export async function sendInquiry(inquiry: Inquiry, locale: string): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.WAYFARER_INQUIRY_EMAIL;
  if (!apiKey || !from || !to) return "not_configured";

  const packageName = inquiry.package === UNDECIDED ? "Not decided" : en[inquiry.package as PackageId].name;

  try {
    const { data, error } = await new Resend(apiKey).emails.send({
      from,
      to,
      replyTo: inquiry.email,
      ...inquiryEmail(inquiry, packageName, locale),
    });
    if (error || !data?.id) {
      console.error("Inquiry email rejected:", error?.name, error?.message);
      return "delivery_failed";
    }
    return "sent";
  } catch (cause) {
    console.error("Inquiry email failed:", cause instanceof Error ? cause.message : cause);
    return "delivery_failed";
  }
}
