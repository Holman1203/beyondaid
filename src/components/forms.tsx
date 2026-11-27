import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { DEMO_MODE, submitForm } from "../lib/submit";

type FieldDef = {
  name: string; label: string; type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean; options?: string[]; placeholder?: string;
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(fields: FieldDef[], values: Record<string, string>) {
  const errors: Record<string, string> = {};
  for (const f of fields) {
    const v = (values[f.name] ?? "").trim();
    if (f.required && !v) errors[f.name] = `${f.label} is required.`;
    else if (v && f.type === "email" && !emailRe.test(v)) errors[f.name] = "Enter a valid email address.";
    else if (v && f.type === "tel" && !/^[+()\d\s-]{7,}$/.test(v)) errors[f.name] = "Enter a valid phone number.";
    else if (f.name === "message" && v && v.length < 10) errors[f.name] = "Please write at least 10 characters.";
  }
  return errors;
}

export function DataForm({
  kind, fields, submitLabel, successMessage,
}: { kind: string; fields: FieldDef[]; submitLabel: string; successMessage: string }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(fields, values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`${kind}-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setState("sending");
    try { await submitForm(kind, values); setState("done"); setValues({}); }
    catch { setState("error"); }
  };

  if (state === "done") {
    return (
      <div role="status" className="rounded-2xl bg-green-50 p-6 text-green-800">
        <CheckCircle2 className="mb-2 h-8 w-8" aria-hidden="true" />
        <p className="font-semibold">{successMessage}</p>
        {DEMO_MODE && (
          <p className="mt-2 text-sm text-green-800/80">
            Demo mode: no form endpoint is configured yet, so this was not actually sent. Please email us directly in the meantime.
          </p>
        )}
        <button className="mt-4 text-sm font-semibold underline" onClick={() => setState("idle")}>Send another</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => {
        const id = `${kind}-${f.name}`;
        const err = errors[f.name];
        const common = {
          id, name: f.name, className: "field", value: values[f.name] ?? "",
          "aria-invalid": !!err, "aria-describedby": err ? `${id}-err` : undefined, "aria-required": f.required,
          onChange: (e: { target: { value: string } }) => setValues({ ...values, [f.name]: e.target.value }),
        };
        return (
          <div key={f.name} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
            <label htmlFor={id} className="mb-1 block text-sm font-semibold text-navy-900">
              {f.label}{f.required && <span className="text-coral-500"> *</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea rows={5} placeholder={f.placeholder} {...common} />
            ) : f.type === "select" ? (
              <select {...common}>
                <option value="">Select…</option>
                {f.options?.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input type={f.type ?? "text"} placeholder={f.placeholder} autoComplete={f.type === "email" ? "email" : undefined} {...common} />
            )}
            {err && <p id={`${id}-err`} className="mt-1 text-sm text-coral-600">{err}</p>}
          </div>
        );
      })}
      <div className="sm:col-span-2">
        {state === "error" && <p className="mb-3 text-sm text-coral-600" role="alert">Something went wrong. Please try again or email us directly.</p>}
        <button type="submit" disabled={state === "sending"} className="btn btn-green disabled:opacity-60">
          {state === "sending" && <Loader2 className="h-4 w-4 animate-spin" />} {submitLabel}
        </button>
      </div>
    </form>
  );
}

export const ContactForm = () => (
  <DataForm kind="contact" submitLabel="Send message" successMessage="Thank you — your message is ready to be sent to our team." fields={[
    { name: "name", label: "Full Name", required: true },
    { name: "email", label: "Email Address", type: "email", required: true },
    { name: "phone", label: "Phone Number", type: "tel" },
    { name: "organization", label: "Organization" },
    { name: "subject", label: "Subject", required: true },
    { name: "message", label: "Message", type: "textarea", required: true },
  ]} />
);

export const VolunteerForm = () => (
  <DataForm kind="volunteer" submitLabel="Submit application" successMessage="Thank you for offering to volunteer. Our team will be in touch." fields={[
    { name: "name", label: "Full Name", required: true },
    { name: "email", label: "Email Address", type: "email", required: true },
    { name: "phone", label: "Phone Number", type: "tel" },
    { name: "interest", label: "Area of interest", type: "select", required: true, options: ["Programme support", "Skills training", "Health & wellbeing", "Communications & media", "Fundraising", "Research & evidence", "Other"] },
    { name: "availability", label: "Availability", type: "select", options: ["Weekdays", "Weekends", "Flexible", "Remote only"] },
    { name: "message", label: "Tell us about yourself", type: "textarea", required: true },
  ]} />
);

export const PartnerForm = () => (
  <DataForm kind="partnership" submitLabel="Send partnership inquiry" successMessage="Thank you for your interest in partnering with us." fields={[
    { name: "organization", label: "Organization", required: true },
    { name: "name", label: "Contact Person", required: true },
    { name: "email", label: "Email Address", type: "email", required: true },
    { name: "phone", label: "Phone Number", type: "tel" },
    { name: "type", label: "Partnership type", type: "select", required: true, options: ["Institutional collaboration", "Corporate social responsibility", "Support a programme", "Government / agency", "NGO / community organisation", "Other"] },
    { name: "message", label: "How would you like to work with us?", type: "textarea", required: true },
  ]} />
);

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!emailRe.test(email)) return setMsg({ ok: false, text: "Enter a valid email address." });
    try {
      await submitForm("newsletter", { email });
      setMsg({ ok: true, text: DEMO_MODE ? "Thanks! (Demo mode: not yet connected.)" : "Thanks for subscribing!" });
      setEmail("");
    } catch { setMsg({ ok: false, text: "Could not subscribe. Try again." }); }
  };
  return (
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor="nl-email" className="sr-only">Email address</label>
      <div className="flex gap-2">
        <input id="nl-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" className="min-w-0 flex-1 rounded-full border-0 bg-white/10 px-4 py-2 text-sm text-white placeholder:text-white/50 focus:bg-white/20" />
        <button className="btn btn-primary !px-4 !py-2 !text-sm">Join</button>
      </div>
      {msg && <p role="status" className={`mt-2 text-xs ${msg.ok ? "text-green-100" : "text-gold-400"}`}>{msg.text}</p>}
    </form>
  );
}
