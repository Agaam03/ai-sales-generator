import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const TEMPLATE_BASE = path.join(process.cwd(), 'src/components/template');

export async function POST(req: Request) {
  try {
    const { templateId } = await req.json();

    if (!templateId) {
      return NextResponse.json({ error: 'Missing templateId' }, { status: 400 });
    }

    const editSectionDir = path.join(TEMPLATE_BASE, templateId, 'edit-section');

    if (!fs.existsSync(editSectionDir)) {
      return NextResponse.json({ error: 'Template not found' }, { status: 404 });
    }

    const readFile = (name: string) => {
      const filePath = path.join(editSectionDir, `${name}.tsx`);
      return fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf-8') : '';
    };

    return NextResponse.json({
      navbar: readFile('Navbar'),
      hero: readFile('Hero'),
      section: readFile('Section'),
      footer: readFile('Footer'),
    });
  } catch (error: any) {
    console.error('Error loading template code:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to load template code' },
      { status: 500 }
    );
  }
}
