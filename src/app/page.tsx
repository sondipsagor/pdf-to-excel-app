import PdfToExcel from "@/components/FileUpload";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 flex flex-col">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📄</span>
            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                PDF to Excel Converter
              </h1>
              <p className="text-slate-500 mt-1">
                Upload PDF files and convert to Excel (.xlsx) with Bengali text support
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-4 py-10 flex-1">
        <PdfToExcel />
      </section>

      <footer className="border-t bg-white">
        <div className="max-w-5xl mx-auto px-4 py-4 text-center text-sm text-slate-400">
          Built with Next.js, PDF.js & SheetJS — Deploy on Vercel
        </div>
      </footer>
    </main>
  );
}