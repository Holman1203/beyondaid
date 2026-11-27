import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { nav, org, programmes } from "../content/site";
import { Logo } from "./ui";
import { NewsletterForm } from "./forms";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  const link = ({ isActive }: { isActive: boolean }) =>
    `font-display text-sm font-semibold transition hover:text-coral-500 ${isActive ? "text-coral-500" : "text-navy-900"}`;
  return (
    <header className="sticky top-0 z-40 border-b border-sand-100 bg-white/90 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:rounded focus:bg-white focus:p-2">Skip to content</a>
      <div className="container-x flex h-20 items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Main">
          {nav.map((n) => <NavLink key={n.to} to={n.to} end={n.to === "/"} className={link}>{n.label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/get-involved#donate" className="btn btn-primary hidden !py-2.5 sm:inline-flex">Donate / Support Us</Link>
          <button
            className="rounded-lg p-2 text-navy-900 xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="border-t border-sand-100 bg-white xl:hidden" aria-label="Mobile">
          <div className="container-x flex flex-col py-3">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === "/"} className={({ isActive }) => `border-b border-sand-100 py-3 font-display font-semibold ${isActive ? "text-coral-500" : "text-navy-900"}`}>{n.label}</NavLink>
            ))}
            <Link to="/get-involved#donate" className="btn btn-primary mt-4">Donate / Support Us</Link>
          </div>
        </nav>
      )}
    </header>
  );
}

const socialIcons = [Facebook, Twitter, Linkedin, Instagram];

function Footer() {
  return (
    <footer className="bg-navy-900 text-white/80">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm">{org.footerStatement}</p>
          <p className="mt-2 text-sm italic text-white/60">{org.tagline}</p>
          <div className="mt-4 flex gap-2">
            {org.social.map((s, i) => {
              const I = socialIcons[i];
              return <a key={s.label} href={s.href} aria-label={s.label} className="rounded-full bg-white/10 p-2 transition hover:bg-coral-500"><I className="h-4 w-4" /></a>;
            })}
          </div>
        </div>
        <div>
          <h3 className="mb-3 font-bold text-white">Quick links</h3>
          <ul className="space-y-2 text-sm">
            {nav.map((n) => <li key={n.to}><Link className="hover:text-white" to={n.to}>{n.label}</Link></li>)}
            <li><Link className="hover:text-white" to="/transparency">Transparency & Accountability</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-bold text-white">Programmes</h3>
          <ul className="space-y-2 text-sm">
            {programmes.map((p) => <li key={p.slug}><Link className="hover:text-white" to={`/programmes#${p.slug}`}>{p.title}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-bold text-white">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0" /><a href={`mailto:${org.email}`} className="hover:text-white">{org.email}</a></li>
            <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0" /><a href={`tel:${org.phoneHref}`} className="hover:text-white">{org.phone}</a></li>
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{org.address}</li>
          </ul>
          <h3 className="mb-2 mt-6 font-bold text-white">Newsletter</h3>
          <NewsletterForm />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-wrap items-center justify-between gap-2 py-5 text-xs">
          <p>© {new Date().getFullYear()} {org.name}. All rights reserved.</p>
          <p className="flex gap-4">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms of Use</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  return (
    <>
      <ScrollManager />
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  );
}
