import { Link } from "react-router-dom";
import {
  HeartHandshake, Users, GraduationCap, Stethoscope, Sprout, Home, ShieldCheck,
  MapPin, Sparkles, ClipboardCheck, ArrowRight, type LucideIcon,
} from "lucide-react";
import { type Programme, type Project, type Post, org, impact, texts } from "../content/site";

const icons: Record<string, LucideIcon> = {
  HeartHandshake, Users, GraduationCap, Stethoscope, Sprout, Home, ShieldCheck, MapPin, Sparkles, ClipboardCheck,
};
export const Icon = ({ name, className }: { name: string; className?: string }) => {
  const C = icons[name] ?? Sparkles;
  return <C className={className} aria-hidden="true" />;
};

export const Logo = ({ light = false }: { light?: boolean }) => (
  <Link to="/" className="flex items-center gap-3" aria-label={`${org.name} — home`}>
    <svg viewBox="0 0 48 48" className="h-10 w-10 shrink-0" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill={light ? "#fff" : "#0f6b5c"} />
      <path d="M24 8 13 23h6l-4 8h18l-4-8h6z" fill={light ? "#0f6b5c" : "#fff"} />
      <rect x="22" y="31" width="4" height="8" fill="#e5533d" />
    </svg>
    <span className="whitespace-nowrap leading-none">
      <span className="font-display text-xl font-extrabold">
        <span className="text-coral-500">Beyond</span>{" "}
        <span className={light ? "text-white" : "text-green-700"}>Aid</span>
      </span>
      <span className={`block text-[11px] font-semibold tracking-wide ${light ? "text-white/75" : "text-muted"}`}>
        Empowerment Foundation
      </span>
    </span>
  </Link>
);

export const SampleBadge = ({ className = "" }: { className?: string }) => (
  <span
    className={`inline-block rounded-full bg-gold-400/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-800 ${className}`}
    title="Placeholder content — replace in src/content/site.ts"
  >
    Sample content
  </span>
);

export const SectionHeading = ({
  eyebrow, title, text, center = false, light = false,
}: { eyebrow?: string; title: string; text?: string; center?: boolean; light?: boolean }) => (
  <div className={`mb-10 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
    {eyebrow && (
      <p className={`mb-2 text-sm font-bold uppercase tracking-widest ${light ? "text-gold-400" : "text-coral-500"}`}>{eyebrow}</p>
    )}
    <h2 className={`text-3xl font-extrabold md:text-4xl ${light ? "text-white" : "text-navy-900"}`}>{title}</h2>
    {text && <p className={`mt-3 text-lg ${light ? "text-white/80" : "text-muted"}`}>{text}</p>}
  </div>
);

export const PageHero = ({ title, text, eyebrow }: { title: string; text?: string; eyebrow?: string }) => (
  <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-green-800 py-16 text-white md:py-24">
    <div className="container-x reveal">
      {eyebrow && <p className="mb-3 text-sm font-bold uppercase tracking-widest text-gold-400">{eyebrow}</p>}
      <h1 className="max-w-3xl text-4xl font-extrabold md:text-5xl">{title}</h1>
      {text && <p className="mt-4 max-w-2xl text-lg text-white/80">{text}</p>}
    </div>
  </section>
);

export const CTASection = ({ title = "Together, We Can Build a Future Beyond Aid." }: { title?: string }) => (
  <section className="bg-gradient-to-r from-green-700 to-green-800 py-16 text-white">
    <div className="container-x text-center">
      <h2 className="mx-auto max-w-3xl text-3xl font-extrabold md:text-4xl">{title}</h2>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/get-involved#partner" className="btn btn-primary">Become a Partner</Link>
        <Link to="/get-involved#volunteer" className="btn btn-outline text-white">Volunteer With Us</Link>
        <Link to="/get-involved#donate" className="btn btn-outline text-white">Support Our Work</Link>
      </div>
    </div>
  </section>
);

export const ProgrammeCard = ({ p }: { p: Programme }) => (
  <Link to={`/programmes#${p.slug}`} className="card card-hover group block p-6">
    <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-green-700 transition group-hover:bg-green-700 group-hover:text-white">
      <Icon name={p.icon} className="h-6 w-6" />
    </span>
    <h3 className="text-xl font-bold text-navy-900">{p.title}</h3>
    <p className="mt-2 text-muted">{p.summary}</p>
    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-coral-500">
      Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
    </span>
  </Link>
);

const statusColor: Record<string, string> = {
  Ongoing: "bg-green-100 text-green-800",
  Completed: "bg-sand-100 text-navy-800",
  Upcoming: "bg-gold-400/25 text-amber-800",
};

export const ProjectCard = ({ p }: { p: Project }) => (
  <article className="card card-hover overflow-hidden">
    <div className="relative h-44 bg-gradient-to-br from-green-100 to-sand-100">
      {p.image ? (
        <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full items-center justify-center text-green-700/40"><ClipboardCheck className="h-12 w-12" aria-hidden="true" /></div>
      )}
      <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${statusColor[p.status]}`}>{p.status}</span>
    </div>
    <div className="p-6">
      {p.placeholder && <SampleBadge className="mb-2" />}
      <h3 className="text-lg font-bold text-navy-900">{p.title}</h3>
      <p className="mt-1 flex items-center gap-1 text-sm text-muted"><MapPin className="h-4 w-4" aria-hidden="true" />{p.location}</p>
      <p className="mt-3 text-sm text-muted">{p.description}</p>
      <dl className="mt-4 space-y-1 border-t border-sand-100 pt-3 text-sm">
        <div className="flex gap-2"><dt className="font-semibold">Period:</dt><dd className="text-muted">{p.period}</dd></div>
        <div className="flex gap-2"><dt className="font-semibold">Partners:</dt><dd className="text-muted">{p.partners}</dd></div>
        <div className="flex gap-2"><dt className="font-semibold">Results:</dt><dd className="text-muted">{p.results}</dd></div>
      </dl>
      <Link to={`/programmes#${p.programme}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-coral-500">
        Learn more <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  </article>
);

export const NewsCard = ({ p, featured = false }: { p: Post; featured?: boolean }) => (
  <article className={`card card-hover p-6 ${featured ? "md:col-span-2 bg-green-50" : ""}`}>
    <div className="mb-3 flex flex-wrap items-center gap-2">
      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">{p.category}</span>
      <span className="text-xs text-muted">{p.date}</span>
      {p.placeholder && <SampleBadge />}
    </div>
    <h3 className={`font-bold text-navy-900 ${featured ? "text-2xl" : "text-lg"}`}>{p.title}</h3>
    <p className="mt-2 text-muted">{p.excerpt}</p>
  </article>
);

export const ImpactStats = ({ dark = false }: { dark?: boolean }) => (
  <div>
    <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
      {impact.map((i) => (
        <div key={i.label} className={`rounded-2xl p-5 text-center ${dark ? "bg-white/10 backdrop-blur" : "card"}`}>
          <Icon name={i.icon} className={`mx-auto mb-2 h-7 w-7 ${dark ? "text-gold-400" : "text-coral-500"}`} />
          <p className={`font-display text-3xl font-extrabold ${dark ? "text-white" : "text-navy-900"}`}>{i.value}</p>
          <p className={`mt-1 text-sm ${dark ? "text-white/75" : "text-muted"}`}>{i.label}</p>
        </div>
      ))}
    </div>
    {texts.impactIsPlaceholder && (
      <p className={`mt-4 text-center text-sm ${dark ? "text-white/70" : "text-muted"}`}>
        Figures will be published once verified by the foundation.
      </p>
    )}
  </div>
);
