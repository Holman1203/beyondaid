import { Eye, Target, Scale } from "lucide-react";
import { Link } from "react-router-dom";
import { coreValues, texts } from "../content/site";
import { CTASection, PageHero, SampleBadge, SectionHeading } from "../components/ui";

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Going beyond aid to build dignity and self-reliance" text="Who we are, what we believe and how we work." />

      <section className="py-16">
        <div className="container-x grid gap-10 md:grid-cols-2">
          <div>
            <SectionHeading title="Who we are" />
            <p className="text-lg text-muted">
              Beyond Aid Empowerment Foundation is a nonprofit organisation that designs and delivers humanitarian and development
              programmes with and for vulnerable populations. We believe assistance is vital — and that it should open the door to
              opportunity, resilience and self-reliance.
            </p>
          </div>
          <div>
            <SectionHeading title="Our background" />
            <div className="card bg-sand-50 p-6 shadow-none">
              <SampleBadge />
              <p className="mt-3 text-muted">
                [Founding story, year of establishment, registration details and leadership will be added here once supplied and
                approved by the foundation.]
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand-50 py-16">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="card p-8">
            <Eye className="mb-3 h-8 w-8 text-green-700" aria-hidden="true" />
            <h2 className="text-2xl font-extrabold text-navy-900">Our vision</h2>
            <p className="mt-3 text-lg text-muted">{texts.vision}</p>
          </div>
          <div className="card p-8">
            <Target className="mb-3 h-8 w-8 text-coral-500" aria-hidden="true" />
            <h2 className="text-2xl font-extrabold text-navy-900">Our mission</h2>
            <p className="mt-3 text-lg text-muted">{texts.mission}</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <SectionHeading eyebrow="What guides us" title="Our core values" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((v, i) => (
              <div key={v.title} className="card card-hover p-6">
                <span className="font-display text-4xl font-extrabold text-coral-500/30">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 text-xl font-bold text-navy-900">{v.title}</h3>
                <p className="mt-2 text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand-50 py-16">
        <div className="container-x grid gap-10 md:grid-cols-2">
          <div>
            <SectionHeading title="Our approach" />
            <ul className="space-y-3 text-muted">
              {["Start with communities: needs are identified and priorities set together.", "Design with evidence: we assess, measure, learn and adapt.", "Build capacity: skills, systems and leadership that outlast any project.", "Work in partnership with communities, government, NGOs and donors."].map((t) => (
                <li key={t} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-coral-500" />{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading title="Our commitment to accountability" />
            <div className="card p-6">
              <Scale className="mb-3 h-7 w-7 text-green-700" aria-hidden="true" />
              <p className="text-muted">
                We are accountable to the people we serve, our partners and supporters. Reports, policies and feedback channels are
                published on our transparency page as they are approved.
              </p>
              <Link to="/transparency" className="btn btn-green mt-4">Transparency & accountability</Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
