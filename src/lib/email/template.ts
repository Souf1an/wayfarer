import type { Inquiry } from "../inquiry-schema";

const entities: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (c) => entities[c]);
/** Removes control characters so user text cannot break out of a header line. */
export const singleLine = (value: string) => value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();

export function inquiryEmail(inquiry: Inquiry, packageName: string, locale: string) {
  const rows: [string, string][] = [
    ["Full name", inquiry.name],
    ["Email address", inquiry.email],
    ["Travel package", packageName],
    ["Preferred dates", inquiry.dates],
    ["Travellers", String(inquiry.travellers)],
    ["Website language", locale],
    ["Message", inquiry.message || "(none)"],
  ];

  return {
    subject: singleLine(`WAYFARER inquiry: ${packageName}, from ${inquiry.name}`),
    text: rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
    html: `<div style="font-family:Georgia,serif;background:#f2eee6;padding:32px;color:#17140f">
<h1 style="font-weight:400;letter-spacing:4px;margin:0 0 4px">WAYFARER</h1>
<p style="margin:0 0 24px">New travel inquiry</p>
<table role="presentation" style="border-collapse:collapse;width:100%;max-width:640px;font-family:Arial,sans-serif;font-size:14px">
${rows
  .map(
    ([label, value]) =>
      `<tr><th align="left" valign="top" style="padding:10px 16px 10px 0;border-top:1px solid #d3c2a4;white-space:nowrap">${label}</th><td dir="auto" style="padding:10px 0;border-top:1px solid #d3c2a4;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
  )
  .join("\n")}
</table></div>`,
  };
}
