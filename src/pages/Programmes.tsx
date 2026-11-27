import { programmes } from "../content/site";
import { CTASection, Icon, PageHero, SampleBadge } from "../components/ui";

const List = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <h4 className="mb-2 text-sm font-bold uppercase tracking-wide text-green-700">{title}</h4>
    <ul className="space-y-1.5 text-sm text-muted">
      {items.map((i) => <li key={i} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral-500" />{i}</li>)}
    </ul>
  </div>
);

export default function Programmes() {
  return (
    <>
      <PageHero eyebrow="Our programmes" title="Programmes that empower people and strengthen communities" text="Draft programme areas, to be confirmed by the foundation. Text and photographs are placeholders until approved." />
      <section className="py-16">
        <div className="container-x space-y-8">
          {programmes.map((p) => (
            <article key={p.slug} id={p.slug} className="card scroll-mt-28 p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-green-700 text-white"><Icon name={p.icon} className="h-6 w-6" /></span>
                <h2 className="text-2xl font-extrabold text-navy-900">{p.title}</h2>
                {p.placeholder && <SampleBadge />}
              </div>
              <p className="mt-4 max-w-3xl text-lg text-muted">{p.overview}</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <List title="Objectives" items={p.objectives} />
                <div>
                  <h4 className="mb-2 text-sm font-bold uppercase tracking-wide text-green-700">Target beneficiaries</h4>
                  <p className="text-sm text-muted">{p.beneficiaries}</p>
                </div>
                <List title="Key activities" items={p.activities} />
                <List title="Expected outcomes" items={p.outcomes} />
              </div>
              <p className="mt-6 rounded-xl bg-sand-50 p-3 text-xs text-muted">Photographs: [to be added from approved project images]</p>
            </article>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
