import { Mail, MapPin, Phone } from "lucide-react";
import { org } from "../content/site";
import { PageHero } from "../components/ui";
import { ContactForm } from "../components/forms";

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact us" title="We would love to hear from you" text="Questions, partnership ideas or feedback — get in touch." />
      <section className="py-16">
        <div className="container-x grid gap-10 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            {[
              { icon: Mail, label: "Email", value: org.email, href: `mailto:${org.email}` },
              { icon: Phone, label: "Phone", value: org.phone, href: `tel:${org.phoneHref}` },
              { icon: MapPin, label: "Address", value: org.address },
            ].map((c) => (
              <div key={c.label} className="card flex items-start gap-4 p-5">
                <span className="rounded-xl bg-green-50 p-3 text-green-700"><c.icon className="h-5 w-5" aria-hidden="true" /></span>
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide text-muted">{c.label}</p>
                  {c.href ? <a href={c.href} className="font-semibold text-navy-900 hover:text-coral-500">{c.value}</a> : <p className="font-semibold text-navy-900">{c.value}</p>}
                </div>
              </div>
            ))}
            <div className="card p-5">
              <p className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">Follow us</p>
              <div className="flex flex-wrap gap-2">
                {org.social.map((s) => <a key={s.label} href={s.href} className="rounded-full bg-sand-100 px-3 py-1.5 text-sm font-semibold hover:bg-green-50">{s.label}</a>)}
              </div>
              <p className="mt-2 text-xs text-muted">[Social media links to be confirmed]</p>
            </div>
          </div>
          <div className="card p-6 md:p-8 lg:col-span-3">
            <h2 className="mb-5 text-2xl font-extrabold text-navy-900">Send us a message</h2>
            <ContactForm />
          </div>
        </div>
        <div className="container-x mt-10">
          {org.mapEmbedUrl ? (
            <iframe title="Office location map" src={org.mapEmbedUrl} className="h-80 w-full rounded-2xl border-0" loading="lazy" />
          ) : (
            <div className="flex h-48 items-center justify-center rounded-2xl bg-sand-100 text-center text-muted">
              <p><MapPin className="mx-auto mb-1 h-6 w-6" aria-hidden="true" />Google Map will appear here once an official office location is confirmed.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
