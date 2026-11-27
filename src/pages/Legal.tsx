import { FileText, ShieldCheck, MessageSquareHeart } from "lucide-react";
import { documents, org } from "../content/site";
import { PageHero, SampleBadge } from "../components/ui";

export function Transparency() {
  return (
    <>
      <PageHero eyebrow="Trust & transparency" title="Accountable to the people we serve" text="Approved reports and policies are published here. We never display documents that have not been approved." />
      <section className="py-16">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {documents.map((d) => (
            <div key={d.group} className="card p-6">
              <h2 className="flex items-center gap-2 text-xl font-bold text-navy-900"><FileText className="h-5 w-5 text-green-700" aria-hidden="true" />{d.group}</h2>
              {d.items.length ? (
                <ul className="mt-3 space-y-2">{d.items.map((i) => <li key={i.href}><a className="font-semibold text-green-700 underline" href={i.href}>{i.title}</a></li>)}</ul>
              ) : (
                <p className="mt-3 text-sm text-muted">No approved documents published yet. [To be added]</p>
              )}
            </div>
          ))}
          <div className="card p-6">
            <h2 className="flex items-center gap-2 text-xl font-bold text-navy-900"><MessageSquareHeart className="h-5 w-5 text-coral-500" aria-hidden="true" />Accountability & feedback</h2>
            <p className="mt-3 text-sm text-muted">
              Community members, partners and supporters can share feedback or raise concerns at any time, confidentially if preferred:{" "}
              <a className="font-semibold text-green-700 underline" href={`mailto:${org.email}?subject=Feedback`}>{org.email}</a>.
            </p>
          </div>
          <div className="card p-6">
            <h2 className="flex items-center gap-2 text-xl font-bold text-navy-900"><ShieldCheck className="h-5 w-5 text-green-700" aria-hidden="true" />Safeguarding</h2>
            <p className="mt-3 text-sm text-muted">
              The foundation is committed to protecting children and adults at risk from harm, exploitation and abuse. The full safeguarding policy will be published here once approved.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

const LegalPage = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <>
    <PageHero title={title} />
    <section className="py-16">
      <div className="container-x max-w-3xl space-y-4 text-muted">
        <SampleBadge />
        <p className="rounded-xl bg-gold-400/15 p-4 text-sm text-amber-900">
          This is a starter draft and not legal advice. Have it reviewed and approved by the foundation (and legal counsel) before relying on it.
        </p>
        {children}
      </div>
    </section>
  </>
);

export const Privacy = () => (
  <LegalPage title="Privacy Policy">
    <h2 className="text-xl font-bold text-navy-900">What we collect</h2>
    <p>When you use the contact, volunteer, partnership or newsletter forms we collect the details you enter (such as name, email, phone and message).</p>
    <h2 className="text-xl font-bold text-navy-900">How we use it</h2>
    <p>We use your information only to respond to you, manage volunteer and partnership enquiries, and send updates you asked for. We do not sell personal data.</p>
    <h2 className="text-xl font-bold text-navy-900">Your choices</h2>
    <p>You may ask us to access, correct or delete your information, or to unsubscribe at any time, by emailing {org.email}.</p>
  </LegalPage>
);

export const Terms = () => (
  <LegalPage title="Terms of Use">
    <h2 className="text-xl font-bold text-navy-900">Use of this website</h2>
    <p>The content of this website is provided for general information about {org.name}. Please do not misuse the site or attempt to disrupt it.</p>
    <h2 className="text-xl font-bold text-navy-900">Content and images</h2>
    <p>Text, logos and photographs belong to the foundation or the respective rights holders and may not be reused without permission.</p>
    <h2 className="text-xl font-bold text-navy-900">Contact</h2>
    <p>Questions about these terms: {org.email}.</p>
  </LegalPage>
);

export const NotFound = () => (
  <>
    <PageHero title="Page not found" text="The page you are looking for does not exist." />
  </>
);
