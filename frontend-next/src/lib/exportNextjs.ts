import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import type { ParsedOutput } from './parser';

export async function exportToNextjs(
  parsed: ParsedOutput, 
  productName: string, 
  templateId?: string,
  overrides?: { hero?: string; section?: string; footer?: string }
) {
  const zip = new JSZip();
  const safeName = productName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'landing-page';

  // 1. Root Files
  zip.file('package.json', JSON.stringify({
    name: safeName,
    version: '0.1.0',
    private: true,
    scripts: {
      dev: 'next dev',
      build: 'next build',
      start: 'next start',
      lint: 'next lint'
    },
    dependencies: {
      'next': '14.2.3',
      'react': '^18',
      'react-dom': '^18',
      'lucide-react': '^0.378.0',
      'framer-motion': '^11.1.7',
      'clsx': '^2.1.1',
      'tailwind-merge': '^2.3.0'
    },
    devDependencies: {
      'typescript': '^5',
      '@types/node': '^20',
      '@types/react': '^18',
      '@types/react-dom': '^18',
      'postcss': '^8',
      'tailwindcss': '^3.4.1',
      'autoprefixer': '^10.0.1'
    }
  }, null, 2));

  zip.file('tsconfig.json', JSON.stringify({
    compilerOptions: {
      lib: ['dom', 'dom.iterable', 'esnext'],
      allowJs: true,
      skipLibCheck: true,
      strict: true,
      noEmit: true,
      esModuleInterop: true,
      module: 'esnext',
      moduleResolution: 'bundler',
      resolveJsonModule: true,
      isolatedModules: true,
      jsx: 'preserve',
      incremental: true,
      plugins: [{ name: 'next' }],
      paths: { '@/*': ['./src/*'] }
    },
    include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
    exclude: ['node_modules']
  }, null, 2));

  zip.file('tailwind.config.ts', `import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#DEDBC8",
        sage: {
          light: "#E5EEE4",
          medium: "#C0E1D2",
          accent: "#7DA78C",
        }
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'Inter', 'sans-serif'],
        heading: ['Instrument Serif', 'serif'],
      },
    },
  },
  plugins: [],
};
export default config;`);

  zip.file('postcss.config.js', `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};`);

  zip.file('next.config.mjs', `/** @type {import('next').NextConfig} */
const nextConfig = {};
export default nextConfig;`);

  // 2. Styles
  zip.file('src/app/globals.css', `@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700&display=swap');

:root {
  --background: #050505;
  --foreground: #ffffff;
}

body {
  background: var(--background);
  color: var(--foreground);
}

/* Liquid Glass (shared utilities) */
.liquid-glass {
  background: rgba(255, 255, 255, 0.01);
  background-blend-mode: luminosity;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  border: none;
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1);
  position: relative;
  overflow: hidden;
}
.liquid-glass::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.4px;
  background: linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.15) 20%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.15) 80%, rgba(255,255,255,0.45) 100%);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}

/* Liquid Glass (strong, for CTAs) */
.liquid-glass-strong {
  background: rgba(255, 255, 255, 0.01);
  background-blend-mode: luminosity;
  backdrop-filter: blur(50px);
  -webkit-backdrop-filter: blur(50px);
  border: none;
  box-shadow: 4px 4px 4px rgba(0, 0, 0, 0.05), inset 0 1px 1px rgba(255, 255, 255, 0.15);
  position: relative;
  overflow: hidden;
}
.liquid-glass-strong::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.4px;
  background: linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.2) 20%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(255,255,255,0.2) 80%, rgba(255,255,255,0.5) 100%);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}

.noise-overlay {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  background-size: 200px 200px;
}

/* Cinematic overlay */
.cinematic-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 30% 30%, rgba(40, 110, 140, 0.4) 0%, transparent 50%),
              radial-gradient(circle at 80% 70%, rgba(20, 50, 80, 0.6) 0%, transparent 60%),
              linear-gradient(180deg, hsla(201, 100%, 10%, 0.5) 0%, hsla(201, 100%, 5%, 0.8) 100%);
  z-index: 1;
  pointer-events: none;
}

/* Animations */
@keyframes fadeRise {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-rise { animation: fadeRise 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }

@keyframes blurFadeUp {
  0% { opacity: 0; filter: blur(20px); transform: translateY(40px); }
  100% { opacity: 1; filter: blur(0); transform: translateY(0); }
}
.animate-blur-fade-up { animation: blurFadeUp 1s ease-out forwards; opacity: 0; }
`);

  // 3. Types
  zip.file('src/types/index.ts', `export interface StructuredSalesData {
  brandName: string;
  headline: string;
  subHeadline: string;
  description: string;
  benefits: string[];
  features: Array<{ title: string; description: string }>;
  socialProof: Array<{ quote: string; author: string; role: string }>;
  pricing: {
    plan: string;
    price: string;
    period?: string;
    features: string[];
  };
  cta: string;
  navLinks: string[];
}`);

  // 4. Content & Components
  zip.file('src/data/content.json', JSON.stringify(parsed.json || {}, null, 2));

  // Components (use overrides if available)
  const heroCode = overrides?.hero || `export default function Hero({ data }: any) { return <section className="py-20 text-center"><h1>{data.headline}</h1></section>; }`;
  const sectionCode = overrides?.section || `export default function Section({ data }: any) { return <section className="py-20">{data.description}</section>; }`;
  const footerCode = overrides?.footer || `export default function Footer({ data }: any) { return <footer className="py-10 text-center">{data.brandName} &copy; 2024</footer>; }`;

  // Fix relative imports in overrides if they exist
  const fixImports = (code: string) => code.replace(/import type \{ StructuredSalesData \} from ['"].*?['"];?/g, "import type { StructuredSalesData } from '@/types';");

  zip.file('src/components/Hero.tsx', fixImports(heroCode));
  zip.file('src/components/Section.tsx', fixImports(sectionCode));
  zip.file('src/components/Footer.tsx', fixImports(footerCode));

  // 5. App Routes
  zip.file('src/app/layout.tsx', `'use client';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}`);

  zip.file('src/app/page.tsx', `'use client';
import Hero from '@/components/Hero';
import Section from '@/components/Section';
import Footer from '@/components/Footer';
import content from '@/data/content.json';
import { StructuredSalesData } from '@/types';

export default function Home() {
  const data = content as StructuredSalesData;
  return (
    <main>
      <Hero data={data} />
      <Section data={data} />
      <Footer data={data} />
    </main>
  );
}`);

  zip.file('README.md', `# ${productName} - Generated by AI

To run this landing page locally:

1. Extract the zip file
2. Run \`npm install\`
3. Run \`npm run dev\`
4. Open [http://localhost:3000](http://localhost:3000)

Your content is located in \`src/data/content.json\`.
Your component code is in \`src/components/\`.
`);

  const blob = await zip.generateAsync({ type: 'blob' });
  saveAs(blob, `${safeName}.zip`);
}
