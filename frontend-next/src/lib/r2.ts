/**
 * Upload a file to Cloudflare R2 via our API route.
 * Returns the public URL of the uploaded file.
 */
export async function uploadToR2(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("/api/upload", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || "Upload failed");
  }

  const data = await response.json();
  return data.url;
}
