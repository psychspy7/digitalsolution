import { redirect } from "next/navigation";
import { getTemplate } from "@/lib/catalogue";

export default async function Inquiry({ searchParams }: { searchParams: Promise<{ template?: string }> }) {
  const { template } = await searchParams;
  const selected = typeof template === "string" ? getTemplate(template) : undefined;
  const contact = new URL("/contact", process.env.CORPORATE_SITE_ORIGIN || "https://thekittycorp.com");
  if (selected) contact.searchParams.set("studio", selected.id);
  redirect(contact.toString());
}
