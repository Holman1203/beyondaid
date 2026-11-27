import { Banknote, HandHeart, Handshake, Building2, Landmark, Layers, Mail } from "lucide-react";
import { org } from "../content/site";
import { PageHero, SectionHeading } from "../components/ui";
import { PartnerForm, VolunteerForm } from "../components/forms";

const ways = [
  { id: "donate", icon: Banknote, title: "Donate", text: "Your gift helps vulnerable people move from crisis towards self-reliance." },
  { id: "volunteer", icon: HandHeart, title: "Volunteer", text: "Share your time and skills with our programmes and communities." },
  { id: "partner", icon: Handshake, title: "Become a Partner", text: "Join us as an organisation to deliver lasting impact together." },
  { id: "support", icon: Layers, title: "Support a Programme", text: "Fund or sponsor a specific programme area that matters to you." },
  { id: "csr", icon: Building2, title: "CSR Partnerships", text: "Align your corporate social responsibility with sustainable community change." },
  { id: "institutional", icon: Landmark, title: "Institutional Collaboration", text: "Government, donors and agencies: let's design and deliver together." },
];

export default function GetInvolved() {
  return (
    <>
      <PageHero eyebrow="Get involved" title="Help us build a future beyond aid" text="There are many ways to be part of this work — as a donor, volunteer, partner or advocate." />

      <section className="py-16">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ways.map((w) => (
            <div key={w.id} className="card card-hover p-6">
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-coral-500/10 text-coral-500"><w.icon className="h-6 w-6" aria-hidden="true" /></span>
              <h2 className="text-xl font-bold text-navy-900">{w.title}</h2>
              <p className="mt-2 text-muted">{w.text}</p>
              <a
                href={w.id === "donate" ? "#donate" : w.id === "volunteer" ? "#volunteer" : "#partner"}
                className="btn btn-outline-dark mt-4 !py-2 !text-sm"
              >
                {w.id === "donate" ? "Donate now" : w.id === "volunteer" ? "Apply to volunteer" : "Enquire"}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="donate" className="scroll-mt-24 bg-sand-50 py-16">
        <div className="container-x max-w-3xl">
          <SectionHeading eyebrow="Donate" title="Support our work" />
          <div className="card p-8">
            <p className="text-muted">
              Online donations are not yet enabled. A secure payment gateway from an approved provider will be connected here
              once the foundation has set one up. No payments can be made on this page.
            </p>
            <button disabled className="btn btn-primary mt-5 cursor-not-allowed opacity-60" aria-disabled="true">Donate online — coming soon</button>
            <p className="mt-5 flex items-center gap-2 text-sm text-muted">
              <Mail className="h-4 w-4" aria-hidden="true" /> To give or arrange a pledge in the meantime, email{" "}
              <a className="font-semibold text-green-700 underline" href={`mailto:${org.email}?subject=Donation%20enquiry`}>{org.email}</a>.
            </p>
            <p className="mt-2 text-xs text-muted">[Bank / mobile-money details to be added only once officially confirmed.]</p>
          </div>
        </div>
      </section>

      <section id="volunteer" className="scroll-mt-24 py-16">
        <div className="container-x max-w-3xl">
          <SectionHeading eyebrow="Volunteer" title="Volunteer with us" text="Tell us a little about yourself and how you would like to help." />
          <div className="card p-6 md:p-8"><VolunteerForm /></div>
        </div>
      </section>

      <section id="partner" className="scroll-mt-24 bg-sand-50 py-16">
        <div className="container-x max-w-3xl">
          <SectionHeading eyebrow="Partner" title="Partnership inquiry" text="For organisations, corporate partners, institutions and programme sponsors." />
          <div className="card p-6 md:p-8"><PartnerForm /></div>
        </div>
      </section>
    </>
  );
}
