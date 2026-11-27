import { useEffect, useRef, useState } from "react";
import { Download, Upload, Save, RotateCcw, Plus, Trash2, Eye } from "lucide-react";
import { getContent } from "../content/site";

type Json = any;

const tabs: { key: string; label: string; help: string }[] = [
  { key: "org", label: "Organisation & contact", help: "Name, email, phone, address, Google Maps embed URL, social links." },
  { key: "texts", label: "Vision, mission & flags", help: "Official statements. Untick 'impactIsPlaceholder' once the impact figures are verified." },
  { key: "hero", label: "Homepage hero", help: "Headline and supporting text on the homepage." },
  { key: "coreValues", label: "Core values", help: "" },
  { key: "programmes", label: "Programmes", help: "Untick 'placeholder' on each programme once confirmed." },
  { key: "impact", label: "Impact figures", help: "Enter verified numbers only (e.g. 12,500)." },
  { key: "projects", label: "Projects", help: "status: Ongoing / Completed / Upcoming. 'programme' must match a programme slug." },
  { key: "posts", label: "News & stories", help: "Posts, announcements and stories." },
  { key: "newsCategories", label: "News categories", help: "" },
  { key: "documents", label: "Reports & policies", help: "Add approved documents: put the PDF in public/documents/ and use href like /documents/annual-report-2025.pdf." },
];

const blankLike = (v: Json): Json => {
  if (typeof v === "string") return "";
  if (typeof v === "boolean") return false;
  if (typeof v === "number") return 0;
  if (Array.isArray(v)) return [];
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blankLike(x)]));
  return "";
};

const pretty = (k: string) => k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

function Node({ k, value, onChange, depth = 0, programmeSlugs }: { k: string; value: Json; onChange: (v: Json) => void; depth?: number; programmeSlugs: string[] }) {
  if (typeof value === "boolean")
    return (
      <label className="flex items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4" /> {pretty(k)}
      </label>
    );

  if (typeof value === "string" || typeof value === "number") {
    const id = `adm-${Math.random().toString(36).slice(2)}`;
    const long = typeof value === "string" && (value.length > 70 || ["text", "description", "overview", "excerpt", "mission", "vision", "summary"].includes(k));
    return (
      <div>
        <label htmlFor={id} className="mb-1 block text-xs font-bold uppercase tracking-wide text-muted">{pretty(k)}</label>
        {k === "status" ? (
          <select id={id} className="field" value={value} onChange={(e) => onChange(e.target.value)}>
            {["Ongoing", "Completed", "Upcoming"].map((s) => <option key={s}>{s}</option>)}
          </select>
        ) : k === "programme" ? (
          <select id={id} className="field" value={value} onChange={(e) => onChange(e.target.value)}>
            {programmeSlugs.map((s) => <option key={s}>{s}</option>)}
          </select>
        ) : long ? (
          <textarea id={id} rows={3} className="field" value={value} onChange={(e) => onChange(e.target.value)} />
        ) : (
          <input id={id} className="field" value={value} onChange={(e) => onChange(typeof value === "number" ? Number(e.target.value) : e.target.value)} />
        )}
      </div>
    );
  }

  if (Array.isArray(value)) {
    const sample = value[0];
    const isStr = value.length === 0 ? false : typeof sample === "string";
    return (
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-wide text-muted">{pretty(k)} ({value.length})</p>
        {value.map((item, i) => (
          <div key={i} className={isStr ? "flex gap-2" : "rounded-xl border border-sand-100 bg-white p-4"}>
            {isStr ? (
              <>
                <input aria-label={`${pretty(k)} ${i + 1}`} className="field" value={item} onChange={(e) => onChange(value.map((x, j) => (j === i ? e.target.value : x)))} />
                <button type="button" aria-label="Remove" className="rounded-lg p-2 text-coral-500 hover:bg-coral-500/10" onClick={() => onChange(value.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></button>
              </>
            ) : (
              <>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-display font-bold text-navy-900">{item.title || item.label || item.group || item.name || `Item ${i + 1}`}</span>
                  <button type="button" className="flex items-center gap-1 text-sm font-semibold text-coral-500" onClick={() => confirm("Remove this item?") && onChange(value.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /> Remove</button>
                </div>
                <Node k={`${k}-${i}`} value={item} depth={depth + 1} programmeSlugs={programmeSlugs} onChange={(v) => onChange(value.map((x, j) => (j === i ? v : x)))} />
              </>
            )}
          </div>
        ))}
        <button type="button" className="btn btn-outline-dark !py-2 !text-sm" onClick={() => onChange([...value, sample !== undefined ? blankLike(sample) : ""])}><Plus className="h-4 w-4" /> Add</button>
      </div>
    );
  }

  if (value && typeof value === "object")
    return (
      <div className={`grid gap-4 ${depth > 0 ? "sm:grid-cols-2" : ""}`}>
        {Object.entries(value).map(([key, v]) => {
          const wide = typeof v === "object" || (typeof v === "string" && v.length > 70) || ["text", "description", "overview", "summary", "excerpt"].includes(key);
          return (
            <div key={key} className={wide ? "sm:col-span-2" : ""}>
              <Node k={key} value={v} depth={depth + 1} programmeSlugs={programmeSlugs} onChange={(nv) => onChange({ ...value, [key]: nv })} />
            </div>
          );
        })}
      </div>
    );
  return null;
}

export default function Admin() {
  const [data, setData] = useState<Record<string, Json>>(() => getContent());
  const [tab, setTab] = useState(tabs[0].key);
  const [note, setNote] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const hasDraft = !!localStorage.getItem("beyondaid-draft");

  useEffect(() => {
    let m = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (!m) { m = document.createElement("meta"); m.name = "robots"; document.head.appendChild(m); }
    m.content = "noindex,nofollow";
    return () => { m!.content = "index,follow"; };
  }, []);

  const flash = (t: string) => { setNote(t); setTimeout(() => setNote(""), 4000); };
  const active = tabs.find((t) => t.key === tab)!;

  const download = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "content.json"; a.click();
    flash("content.json downloaded. Upload it to the site's public folder to publish.");
  };
  const saveDraft = () => { localStorage.setItem("beyondaid-draft", JSON.stringify(data)); flash("Preview saved on this browser. Open the site pages to see it. Visitors do not see it until you publish content.json."); };
  const clearDraft = () => { localStorage.removeItem("beyondaid-draft"); flash("Local preview cleared. Reload to see the published content."); };
  const importFile = async (f: File) => {
    try { const j = JSON.parse(await f.text()); setData({ ...data, ...j }); flash("Imported. Review, then save preview or download."); }
    catch { flash("That file is not valid JSON."); }
  };

  return (
    <div className="min-h-screen bg-sand-50">
      <div className="sticky top-20 z-30 border-b border-sand-100 bg-white/95 backdrop-blur">
        <div className="container-x flex flex-wrap items-center gap-2 py-3">
          <h1 className="mr-auto text-xl font-extrabold text-navy-900">Content editor</h1>
          <button className="btn btn-outline-dark !py-2 !text-sm" onClick={saveDraft}><Eye className="h-4 w-4" /> Save preview</button>
          <button className="btn btn-green !py-2 !text-sm" onClick={download}><Download className="h-4 w-4" /> Download content.json</button>
          <button className="btn btn-outline-dark !py-2 !text-sm" onClick={() => fileRef.current?.click()}><Upload className="h-4 w-4" /> Import</button>
          <input ref={fileRef} type="file" accept="application/json" hidden onChange={(e) => e.target.files?.[0] && importFile(e.target.files[0])} />
          {hasDraft && <button className="btn btn-outline-dark !py-2 !text-sm" onClick={clearDraft}><RotateCcw className="h-4 w-4" /> Clear preview</button>}
        </div>
        {note && <p role="status" className="container-x pb-3 text-sm font-semibold text-green-700"><Save className="mr-1 inline h-4 w-4" />{note}</p>}
      </div>

      <div className="container-x grid gap-6 py-8 lg:grid-cols-4">
        <nav className="card h-fit p-2 lg:sticky lg:top-44" aria-label="Sections">
          {tabs.map((t) => (
            <button key={t.key} onClick={() => setTab(t.key)} aria-current={tab === t.key}
              className={`block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold ${tab === t.key ? "bg-green-700 text-white" : "hover:bg-green-50"}`}>{t.label}</button>
          ))}
        </nav>
        <section className="card p-6 lg:col-span-3">
          <h2 className="text-2xl font-extrabold text-navy-900">{active.label}</h2>
          {active.help && <p className="mb-5 mt-1 text-sm text-muted">{active.help}</p>}
          <div className="mt-4">
            <Node k={active.key} value={data[active.key]} onChange={(v) => setData({ ...data, [active.key]: v })} programmeSlugs={(data.programmes ?? []).map((p: Json) => p.slug)} />
          </div>
        </section>
      </div>

      <div className="container-x pb-12 text-sm text-muted">
        <p className="rounded-xl bg-white p-4">
          <strong>How publishing works:</strong> this editor changes nothing on the live site by itself. Download <code>content.json</code>, place it in the
          website's <code>public/</code> folder, and redeploy (or upload it to your host). Anyone can open this page, but only people who can upload files to the site can publish changes.
        </p>
      </div>
    </div>
  );
}
