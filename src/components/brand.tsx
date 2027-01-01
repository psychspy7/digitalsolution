"use client";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { OFFICIAL } from "@/lib/catalogue";

export const WHATSAPP_NUMBER = "+919241619573";
export const WHATSAPP_URL = "https://wa.me/919241619573?text=Hello%20Kitty%20Corp%2C%20I%20would%20like%20to%20discuss%20a%20website%20project%20for%20my%20business.";

export function Brand({ light = false }: { light?: boolean }) {
  return <Link href="/" className={light ? "studio-identity light" : "studio-identity"} aria-label="Digital Solutions Studio home"><img src="/studio-mark.webp" alt="" width="36" height="36" /><span>KITTY CORP<small>Digital Solutions Studio</small></span></Link>;
}
export function SiteNav() {
  function toggle() {
    const root = document.documentElement;
    const dark = root.dataset.appearance ? root.dataset.appearance === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.appearance = dark ? "light" : "dark";
    try { localStorage.setItem("studio-appearance",root.dataset.appearance); } catch {}
  }
  return <header className="studio-mast"><Brand/><nav aria-label="Studio"><Link href="/#blueprints">Demos</Link><Link href="/#pricing">Pricing</Link><Link href="/#industries">Industries</Link></nav>
    <div className="studio-tools"><a href={WHATSAPP_URL} aria-label="Discuss a project on WhatsApp">WhatsApp</a><button onClick={toggle} type="button" aria-label="Switch light or dark appearance"><Sun className="sun-icon" size={18}/><Moon className="moon-icon" size={18}/></button></div></header>;
}
export function SiteFooter() {
  return <footer className="studio-foot"><Brand/><div><a href="mailto:support@thekittycorp.com">Email the Studio</a><a href={OFFICIAL}>KITTY CORP</a></div>
    <nav aria-label="Legal"><Link href="/privacy-policy">Privacy</Link><Link href="/terms-and-conditions">Terms</Link><Link href="/refund-cancellation">Refunds &amp; cancellation</Link></nav></footer>;
}
