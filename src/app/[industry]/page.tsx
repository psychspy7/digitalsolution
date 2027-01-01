import { notFound } from "next/navigation";
import Link from "next/link";

import { getIndustry, industries, templates } from "@/lib/catalogue";
import { SiteNav, SiteFooter } from "@/components/brand";
import { TemplateLibrary } from "@/components/template-library";

export function generateStaticParams() {
  return [
    ...industries.map((i) => ({ industry: i.id })),
    { industry: "library" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ industry: string }>;
}) {
  const { industry } = await params;
  const isLibrary = industry === "library";
  const ind = getIndustry(industry);

  return {
    title: isLibrary
      ? `Website demo library · ${templates.length} designs`
      : `${ind?.name || "Industry"} Blueprints`,
    description: isLibrary
      ? `Explore ${templates.length} website demos across ${industries.length} industries.`
      : ind?.description || "Bespoke digital architecture for your business.",
  };
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ industry: string }>;
}) {
  const { industry } = await params;
  const isLibrary = industry === "library";
  const ind = getIndustry(industry);

  if (!ind && !isLibrary) notFound();

  return (
    <>
      <SiteNav />
      <main id="main" className="studio-edition">
        <section className="demo-index">
          <div className="demo-heading"><h1>{ind ? ind.name : "Website demo library"}</h1><Link href="/#industries">Industries</Link></div>
        <TemplateLibrary industryId={ind?.id} />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
