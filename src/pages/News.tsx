import { useState } from "react";
import { newsCategories, posts } from "../content/site";
import { NewsCard, PageHero } from "../components/ui";
import { NewsletterForm } from "../components/forms";

export default function News() {
  const [cat, setCat] = useState("All");
  const list = posts.filter((p) => cat === "All" || p.category === cat);
  return (
    <>
      <PageHero eyebrow="News & stories" title="Updates, stories and reports from the foundation" text="Sample entries — replace with approved announcements and genuine stories." />
      <section className="py-16">
        <div className="container-x">
          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {["All", ...newsCategories].map((c) => (
              <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? "bg-green-700 text-white" : "bg-sand-100 text-navy-900 hover:bg-green-50"}`}>{c}</button>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => <NewsCard key={p.slug} p={p} featured={cat === "All" && i === 0} />)}
          </div>
          {!list.length && <p className="rounded-2xl bg-sand-50 p-8 text-center text-muted">Nothing in this category yet.</p>}
        </div>
      </section>
      <section className="bg-navy-900 py-14 text-white">
        <div className="container-x max-w-xl text-center">
          <h2 className="text-2xl font-extrabold">Stay informed</h2>
          <p className="mb-4 mt-2 text-white/75">Get news and updates from the foundation by email.</p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
