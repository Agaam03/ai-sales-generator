/**
 * Loads the default component code for a template from the filesystem.
 * This is called on the client side via an API route.
 */
export async function loadTemplateComponents(templateId: string): Promise<{
  navbar: string;
  hero: string;
  section: string;
  footer: string;
} | null> {
  try {
    const res = await fetch('/api/load-template-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ templateId }),
    });

    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
