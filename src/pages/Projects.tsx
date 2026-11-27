import { useMemo, useState } from "react";
import { programmes, projects } from "../content/site";
import { CTASection, ImpactStats, PageHero, ProjectCard, SectionHeading } from "../components/ui";

const statuses = ["All", "Ongoing", "Completed", "Upcoming"] as const;

export default function Projects() {
  const [programme, setProgramme] = useState("all");
  const [status, setStatus] = useState<(typeof statuses)[number]>("All");
  const [q, setQ] = useState("");

  const list = useMemo(
    () => projects.filter((p) =>
      (programme === "all" || p.programme === programme) &&
      (status === "All" || p.status === status) &&
      (!q || `${p.title} ${p.location} ${p.description}`.toLowerCase().includes(q.toLowerCase()))),
    [programme, status, q],
  );

  return (
    <>
      <PageHero eyebrow="Projects & impact" title="Our projects and the change they create" text="Explore ongoing and completed projects. Entries are samples until verified project data is supplied." />
      <section className="py-16">
        <div className="container-x">
          <div className="mb-8 grid gap-4 rounded-2xl bg-sand-50 p-4 md:grid-cols-3">
            <div>
              <label htmlFor="f-search" className="mb-1 block text-sm font-semibold">Search</label>
              <input id="f-search" type="search" className="field" placeholder="Search projects…" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <div>
              <label htmlFor="f-prog" className="mb-1 block text-sm font-semibold">Programme area</label>
              <select id="f-prog" className="field" value={programme} onChange={(e) => setProgramme(e.target.value)}>
                <option value="all">All programmes</option>
                {programmes.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}
              </select>
            </div>
            <div>
              <span className="mb-1 block text-sm font-semibold">Status</span>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
                {statuses.map((s) => (
                  <button key={s} aria-pressed={status === s} onClick={() => setStatus(s)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${status === s ? "bg-green-700 text-white" : "bg-white text-navy-900 hover:bg-green-50"}`}>{s}</button>
                ))}
              </div>
            </div>
          </div>
          <p className="mb-4 text-sm text-muted" aria-live="polite">{list.length} project{list.length === 1 ? "" : "s"} shown</p>
          {list.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
          ) : (
            <p className="rounded-2xl bg-sand-50 p-8 text-center text-muted">No projects match your filters.</p>
          )}
        </div>
      </section>
      <section className="bg-sand-50 py-16">
        <div className="container-x"><SectionHeading eyebrow="Impact" title="Results at a glance" center /><ImpactStats /></div>
      </section>
      <CTASection />
    </>
  );
}
