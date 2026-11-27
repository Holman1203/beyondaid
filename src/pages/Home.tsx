import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";
import { hero, programmes, projects, texts, org } from "../content/site";
import { CTASection, ImpactStats, ProgrammeCard, ProjectCard, SectionHeading, SampleBadge } from "../components/ui";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <img src="/images/children.jpg" alt="Children in a community smiling and waving at the camera" className="absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/80 to-transparent" />
        <div className="container-x relative py-20 md:py-32">
          <div className="reveal max-w-2xl">
            <p className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1 text-sm font-semibold text-gold-400">{org.tagline}</p>
            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">{hero.headline}</h1>
            <p className="mt-6 text-lg text-white/85 md:text-xl">{hero.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/get-involved#donate" className="btn btn-primary">Support Our Mission</Link>
              <Link to="/programmes" className="btn btn-outline text-white">Explore Our Programmes</Link>
              <Link to="/get-involved#partner" className="btn text-white underline-offset-4 hover:underline">Partner With Us <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20">
        <div className="container-x grid items-center gap-12 md:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Who we are" title="Beyond temporary assistance — towards lasting dignity" />
            <p className="text-lg text-muted">
              Our name carries our purpose. Humanitarian aid saves lives and eases hardship, but lasting change comes when people and
              communities gain the skills, resources and opportunities to stand on their own.
            </p>
            <p className="mt-4 text-lg text-muted">
              That is what going <strong className="text-navy-900">Beyond Aid</strong> means: moving from short-term relief to lasting opportunity,
              dignity and self-reliance.
            </p>
            <Link to="/about" className="btn btn-outline-dark mt-6">About the foundation <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-4">
            <div className="card border-l-4 border-green-700 p-6">
              <h3 className="text-sm font-bold uppercase tracking-widest text-green-700">Our vision</h3>
              <p className="mt-2 text-lg font-semibold text-navy-900">{texts.vision}</p>
            </div>
            <div className="card border-l-4 border-coral-500 p-6">
              <h3 className="text-sm font-bold uppercase tracking-widest text-coral-500">Our mission</h3>
              <p className="mt-2 text-navy-900">{texts.mission}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Focus areas */}
      <section className="bg-sand-50 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Our focus areas" title="Programmes built around people and communities" text="Draft programme areas — to be confirmed by the foundation." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programmes.map((p) => <ProgrammeCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="bg-gradient-to-br from-navy-900 to-green-800 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Our impact" title="Measuring change that lasts" light center />
          <ImpactStats dark />
        </div>
      </section>

      {/* Featured projects */}
      <section className="py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Featured projects" title="Work in the field" />
            <Link to="/projects" className="btn btn-outline-dark mb-10">All projects <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p) => <ProjectCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="bg-sand-50 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Stories of change" title="Voices from the communities we serve" center />
          <div className="card mx-auto max-w-3xl p-8 text-center">
            <Quote className="mx-auto mb-3 h-8 w-8 text-coral-500" aria-hidden="true" />
            <SampleBadge />
            <p className="mt-3 text-lg text-muted">
              Genuine beneficiary stories, testimonials and approved photographs will appear here. We only share stories with the full
              consent of the people involved.
            </p>
            <Link to="/news" className="btn btn-outline-dark mt-6">Visit News & Stories</Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
