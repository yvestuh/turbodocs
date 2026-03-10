import fs from 'fs';
import path from 'path';

const slugs = [
  'word-to-pdf', 'unlock-pdf', 'translate-pdf', 'split-pdf', 'rotate-pdf', 'protect-pdf',
  'powerpoint-to-pdf', 'pdf-to-powerpoint', 'pdf-to-word', 'pdf-to-jpg', 'pdf-to-excel',
  'pdf-to-pdfa', 'organise-pdf', 'ocr-pdf', 'merge-pdf', 'html-to-pdf', 'jpg-to-pdf',
  'excel-to-pdf', 'edit-pdf', 'compress-pdf', 'add-watermark', 'add-page-numbers'
];

slugs.forEach(slug => {
  const filePath = path.join(process.cwd(), 'src', 'app', slug, 'page.tsx');
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (!content.includes('toolSlug=')) {
      content = content.replace(/<ToolPageClient\n\s*toolName=/g, `<ToolPageClient\n      toolSlug="${slug}"\n      toolName=`);
      fs.writeFileSync(filePath, content);
      console.log(`Patched ${slug}/page.tsx`);
    } else {
      console.log(`Skipped ${slug}/page.tsx (already has toolSlug)`);
    }
  } else {
    console.log(`File not found: ${filePath}`);
  }
});
