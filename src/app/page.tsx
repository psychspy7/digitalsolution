import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check, Globe2, Layers, ShieldCheck } from "lucide-react";
import { SiteNav, SiteFooter, WHATSAPP_URL } from "@/components/brand";

import { templates, industries } from "@/lib/catalogue";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://business.thekittycorp.com/#organization",
  name: "KITTY CORP Digital Solutions",
  url: "https://business.thekittycorp.com/",
  logo: "https://thekittycorp.com/brand/kitty-corp-logo-dark.webp",
  description:
    "KITTY CORP Digital Solutions designs and develops business websites, e-commerce platforms and custom digital experiences for clients in India and worldwide.",
  areaServed: ["India", "Worldwide"],
  parentOrganization: {
    "@type": "Organization",
    "@id": "https://thekittycorp.com/#organization",
    name: "KITTY CORP",
    url: "https://thekittycorp.com/",
  },
  priceRange: "USD 200–1500+",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Website development services",
    itemListElement: [
      { "@type": "Offer", price: "200", priceCurrency: "USD", itemOffered: { "@type": "Service", name: "Basic Website Development" } },
      { "@type": "Offer", price: "800", priceCurrency: "USD", itemOffered: { "@type": "Service", name: "Business Website Development" } },
      { "@type": "Offer", price: "1500", priceCurrency: "USD", itemOffered: { "@type": "Service", name: "E-commerce Website Development" } },
    ],
  },
};

export default function Home() {
  const premierTemplate =
    templates.find((template) => template.id === "real-estate-1") || templates[0];

  const selected = industries.slice(0, 6).map(industry => templates.find(t => t.industry === industry.id)).filter(t => t !== undefined);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteNav />
      <main id="main" className="studio-edition">
        <section className="studio-feature"><div>
          <h1>Explore our website demos.</h1><p>Open a working design. Try it as a visitor, then tell us what your business needs.</p>
          <div className="studio-actions"><Link href={`/templates/${premierTemplate.id}`}>Preview this design</Link><a href="/library">Browse all {templates.length} demos</a></div>
        </div><figure><Link href={`/templates/${premierTemplate.id}`} aria-label={`Preview ${premierTemplate.name}`}><Image src="/residential-demo.webp" alt="The residential property demo homepage, with its property collection and viewing enquiry" width={1280} height={840} preload sizes="(max-width:780px) 92vw, 54vw" /></Link><figcaption>{premierTemplate.name}</figcaption></figure></section>
        <section className="demo-index" id="blueprints">
          <div className="demo-heading"><h2>Selected designs</h2><Link href="/library">View all {templates.length} demos</Link></div>
          <ul className="studio-selection">{selected.map(t => <li key={t.id}>
            <span>{industries.find(i => i.id === t.industry)?.name}</span>
            <Link className="selection-title" href={`/templates/${t.id}`}>{t.specialty}</Link>
            <Link href={`/inquiry?template=${t.id}`} aria-label={`Customize ${t.specialty}`}>Customize</Link>
          </li>)}</ul>
        </section>
        <section id="pricing" className="section-wrap pricing-section compact-pricing">
          <div className="section-heading">
            <div>
              
              <h2>Packages and pricing</h2>
            </div>
            <p>Prices are starting points in USD. Your final quote reflects the agreed scope, content, integrations and delivery requirements.</p>
          </div>
          <div className="pricing-grid">
            <article className="pricing-card">
              <span className="pricing-tier-label">Basic Website</span>
              <div className="pricing-amount"><h3>From $200</h3><small>USD · one-time project starting price</small></div>
              <p>A polished, responsive online presence for businesses that need a clear place to be found and contacted.</p>
              <ul className="pricing-features">
                <li><Check size={14} /> Mobile and desktop responsive design</li>
                <li><Check size={14} /> Essential pages and navigation</li>
                <li><Check size={14} /> Contact and enquiry path</li>
                <li><Check size={14} /> Basic on-page SEO setup</li>
              </ul>
              <a className="button outline-btn pricing-action-btn" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Discuss Basic <ArrowUpRight size={16} /></a>
            </article>
            <article className="pricing-card featured-pricing-card">
              
              <span className="pricing-tier-label">Business Website</span>
              <div className="pricing-amount"><h3>From $800</h3><small>USD · one-time project starting price</small></div>
              <p>A tailored multi-page platform to present your services, build trust and turn visits into qualified enquiries.</p>
              <ul className="pricing-features">
                <li><Check size={14} /> Custom multi-page architecture</li>
                <li><Check size={14} /> Tailored design and conversion flow</li>
                <li><Check size={14} /> Lead forms and agreed integrations</li>
                <li><Check size={14} /> Technical and on-page SEO foundations</li>
                <li><Check size={14} /> Analytics and performance setup</li>
              </ul>
              <a className="button dark pricing-action-btn" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Discuss Business <ArrowUpRight size={16} /></a>
            </article>
            <article className="pricing-card">
              <span className="pricing-tier-label">E-commerce Website</span>
              <div className="pricing-amount"><h3>From $1,500</h3><small>USD · one-time project starting price</small></div>
              <p>A considered online storefront with product discovery, shopping flows and agreed commerce integrations.</p>
              <ul className="pricing-features">
                <li><Check size={14} /> Product catalogue and categories</li>
                <li><Check size={14} /> Cart and checkout integration</li>
                <li><Check size={14} /> Order and customer workflows</li>
                <li><Check size={14} /> Mobile-first shopping experience</li>
                <li><Check size={14} /> E-commerce SEO foundations</li>
              </ul>
              <a className="button outline-btn pricing-action-btn" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Discuss E-commerce <ArrowUpRight size={16} /></a>
            </article>
          </div>

          <div className="bonus-grid" aria-label="Included project bonuses">
            <article className="bonus-card">
              <Globe2 size={21} />
              <div><h3>1 year domain included</h3><p>One year of standard domain registration is included. Renewal is paid by you from year two onward.</p></div>
            </article>
            <article className="bonus-card">
              <Layers size={21} />
              <div><h3>1 month free maintenance</h3><p>Included after launch. Continue afterwards at $100/month or $1,000/year for 12 months (two months free).</p></div>
            </article>
            <article className="bonus-card">
              <ShieldCheck size={21} />
              <div><h3>Your accounts. Your control.</h3><p>Hosting, third-party APIs and paid plugins/apps are purchased directly under your own accounts.</p></div>
            </article>
          </div>
          <p className="pricing-disclaimer">Domain availability and eligibility are confirmed before registration. Third-party subscriptions, usage charges, taxes and premium domain costs are separate unless your written quote says otherwise. Ongoing maintenance begins only if you choose a paid plan.</p>
        </section>

        <section id="industries" className="section-wrap industry-showcase" aria-labelledby="industries-title">
          <div className="section-heading">
            <div>
              
              <h2 id="industries-title">Industry collections</h2>
            </div>
            <p>Browse all 18 collections. Each one opens a focused set of website concepts and starting points for that industry.</p>
          </div>
          <div className="industry-grid compact-industry-grid">
            {industries.map((industry) => (
              <Link href={`/${industry.id}`} key={industry.id} className="industry-link">
                <h3>{industry.name}</h3><ArrowUpRight size={17} />
              </Link>
            ))}
          </div>
        </section>

      </main><SiteFooter />
    </>
  );
}
