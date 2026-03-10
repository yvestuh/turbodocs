import { ToolCard } from "@/components/tools/ToolCard";
import { 
  FilePlus2, SplitSquareHorizontal, Shrink, FileText, FileUp,
  Image as ImageIcon, ImagePlus, RotateCw, Droplets, ListOrdered,
  Unlock, ShieldCheck, Zap, Presentation, Sheet, Code2, Archive,
  FolderSync, ScanText, Languages, PenLine
} from "lucide-react";

const toolCategories = [
  {
    label: "Most Popular",
    tools: [
      { title: "Merge PDF", description: "Combine multiple PDFs into one document.", href: "/merge-pdf", icon: FilePlus2, colorClass: "text-brand-600", isPopular: true },
      { title: "Split PDF", description: "Extract pages or split into smaller files.", href: "/split-pdf", icon: SplitSquareHorizontal, colorClass: "text-orange-500", isPopular: true },
      { title: "Compress PDF", description: "Reduce file size without losing quality.", href: "/compress-pdf", icon: Shrink, colorClass: "text-emerald-500", isPopular: true },
    ],
  },
  {
    label: "Convert to PDF",
    tools: [
      { title: "JPG to PDF", description: "Convert JPG images into a PDF document.", href: "/jpg-to-pdf", icon: ImagePlus, colorClass: "text-pink-500" },
      { title: "Word to PDF", description: "Convert Word documents into PDF files.", href: "/word-to-pdf", icon: FileUp, colorClass: "text-indigo-600" },
      { title: "PowerPoint to PDF", description: "Convert presentations into PDF format.", href: "/powerpoint-to-pdf", icon: Presentation, colorClass: "text-red-500" },
      { title: "Excel to PDF", description: "Convert spreadsheets into PDF documents.", href: "/excel-to-pdf", icon: Sheet, colorClass: "text-green-600" },
      { title: "HTML to PDF", description: "Convert web pages into PDF files.", href: "/html-to-pdf", icon: Code2, colorClass: "text-sky-600" },
    ],
  },
  {
    label: "Convert from PDF",
    tools: [
      { title: "PDF to JPG", description: "Convert PDF pages to JPG images.", href: "/pdf-to-jpg", icon: ImageIcon, colorClass: "text-purple-500" },
      { title: "PDF to Word", description: "Convert PDFs to editable Word documents.", href: "/pdf-to-word", icon: FileText, colorClass: "text-blue-600" },
      { title: "PDF to PowerPoint", description: "Convert PDFs to editable presentations.", href: "/pdf-to-powerpoint", icon: Presentation, colorClass: "text-orange-600" },
      { title: "PDF to Excel", description: "Extract tables into Excel spreadsheets.", href: "/pdf-to-excel", icon: Sheet, colorClass: "text-emerald-600" },
      { title: "PDF to PDF/A", description: "Convert to ISO-standard archival format.", href: "/pdf-to-pdfa", icon: Archive, colorClass: "text-slate-600" },
    ],
  },
  {
    label: "Edit & Organise",
    tools: [
      { title: "Edit PDF", description: "Edit text, images, and links directly.", href: "/edit-pdf", icon: PenLine, colorClass: "text-violet-600" },
      { title: "Organise PDF", description: "Reorder, delete, or rearrange pages.", href: "/organise-pdf", icon: FolderSync, colorClass: "text-teal-600" },
      { title: "Rotate PDF", description: "Rotate pages to the correct orientation.", href: "/rotate-pdf", icon: RotateCw, colorClass: "text-teal-500" },
      { title: "Add Watermark", description: "Stamp watermarks to protect your content.", href: "/add-watermark", icon: Droplets, colorClass: "text-cyan-600" },
      { title: "Add Page Numbers", description: "Automatically number your PDF pages.", href: "/add-page-numbers", icon: ListOrdered, colorClass: "text-amber-600" },
    ],
  },
  {
    label: "PDF Security",
    tools: [
      { title: "Unlock PDF", description: "Remove passwords and restrictions.", href: "/unlock-pdf", icon: Unlock, colorClass: "text-slate-600" },
      { title: "Protect PDF", description: "Encrypt with a password for security.", href: "/protect-pdf", icon: ShieldCheck, colorClass: "text-rose-500" },
    ],
  },
  {
    label: "AI-Powered",
    tools: [
      { title: "OCR PDF", description: "Extract text from scanned documents.", href: "/ocr-pdf", icon: ScanText, colorClass: "text-amber-500" },
      { title: "Translate PDF", description: "Translate documents while preserving layout.", href: "/translate-pdf", icon: Languages, colorClass: "text-blue-500" },
    ],
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full bg-gradient-to-b from-brand-50 to-surface-50 pt-24 pb-16 px-4">
        <div className="container mx-auto text-center max-w-4xl animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-brand-100 text-brand-700 font-medium text-sm mb-8">
            <Zap className="w-4 h-4 text-accent-500" fill="currentColor" />
            <span>Faster. Simpler. More Affordable.</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-surface-900 tracking-tight leading-tight mb-6">
            Every tool you need to <br className="hidden md:block"/> work with PDFs in one place
          </h1>
          <p className="text-xl text-surface-600 mb-10 max-w-2xl mx-auto font-light">
            Merge, split, compress, convert, edit, and translate PDFs. 
            No account needed. 10 free uses per day.
          </p>
        </div>
      </section>

      {/* Categorized Tools Grid */}
      <section className="w-full px-4 py-12 bg-surface-50 -mt-8">
        <div className="container mx-auto max-w-6xl space-y-16 relative z-10">
          {toolCategories.map((category) => (
            <div key={category.label} className="animate-slide-up">
              <h2 className="text-2xl font-bold text-surface-900 mb-6 flex items-center gap-3">
                <span className="w-1.5 h-7 bg-gradient-to-b from-brand-500 to-accent-500 rounded-full" />
                {category.label}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {category.tools.map((tool) => (
                  <ToolCard key={tool.title} {...tool} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="w-full py-24 bg-white px-4 border-t border-surface-100">
        <div className="container mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold mb-12">Why choose TurboDocs?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="p-6 bg-surface-50 rounded-2xl border border-surface-200">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
              <p className="text-surface-600">Our edge-optimized engine completes your tasks in a fraction of the time.</p>
            </div>
            <div className="p-6 bg-surface-50 rounded-2xl border border-surface-200">
              <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-xl flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure & Private</h3>
              <p className="text-surface-600">Files processed in isolated containers. Auto-deleted after 2 hours.</p>
            </div>
            <div className="p-6 bg-surface-50 rounded-2xl border border-surface-200">
              <div className="w-12 h-12 bg-accent-100 text-accent-600 rounded-xl flex items-center justify-center mb-4">
                <FilePlus2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No Account Needed</h3>
              <p className="text-surface-600">Use any tool instantly — 10 free uses per day, zero sign-up friction.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
