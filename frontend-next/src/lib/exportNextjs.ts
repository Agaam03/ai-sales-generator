import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import type { ParsedOutput } from './parser';

export async function exportToNextjs(parsed: ParsedOutput, productName: string) {
  const zip = new JSZip();
  const safeName = productName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'landing-page';

  if (parsed.json) {
    zip.file('sales-data.json', JSON.stringify(parsed.json, null, 2));
  } else if (parsed.html) {
    zip.file('index.html', parsed.html);
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  saveAs(blob, `${safeName}.zip`);
}
