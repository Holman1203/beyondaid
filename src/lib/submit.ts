/**
 * Form submission adapter.
 * Set VITE_FORM_ENDPOINT (e.g. a Formspree / Getform / your own API URL) in a .env file
 * and every form on the site will POST JSON there. Without it, forms validate and show a
 * success message but NOTHING is sent ("demo mode") — nobody receives the submission.
 */
export const DEMO_MODE = !import.meta.env.VITE_FORM_ENDPOINT;

export async function submitForm(kind: string, data: Record<string, string>): Promise<void> {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
  if (!endpoint) {
    await new Promise((r) => setTimeout(r, 600));
    return;
  }
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ form: kind, ...data }),
  });
  if (!res.ok) throw new Error("Submission failed");
}
