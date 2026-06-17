"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { normalizeBengali } from "@/utils/bengaliNormalizer";
import { exportToExcel } from "@/utils/excelExporter";

interface ParsedRow {
  page: number;
  text: string;
}

export default function PdfToExcel() {
  const [files, setFiles] = useState<File[]>([]);
  const [parsing, setParsing] = useState(false);
  const [data, setData] = useState<ParsedRow[]>([]);
  const [error, setError] = useState<string>("");
  const [progress, setProgress] = useState(0);
  const [converting, setConverting] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setError("");
    setData([]);
    setProgress(0);
    setFiles(acceptedFiles);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    maxSize: 100 * 1024 * 1024,
    onDropRejected: (rejections) => {
      const msg = rejections[0]?.errors[0]?.message || "File rejected";
      setError(msg);
    },
  });

  const removeFile = () => {
    setFiles([]);
    setData([]);
    setError("");
    setProgress(0);
  };

  const handleParse = async () => {
    if (files.length === 0) return;
    setParsing(true);
    setError("");
    setProgress(0);

    try {
      const result = await parsePDF(files[0], (p) => setProgress(p));
      setData(result);
    } catch (err: any) {
      setError(err.message || "Failed to parse PDF");
    } finally {
      setParsing(false);
    }
  };

  const handleExportExcel = () => {
    if (data.length === 0) return;
    setConverting(true);

    try {
      const filename = files[0]?.name?.replace(".pdf", "") || "export";
      exportToExcel(data, filename);
    } catch (err: any) {
      setError(err.message || "Failed to export Excel");
    } finally {
      setConverting(false);
    }
  };

  return (
    <div>
      {/* Drop Zone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-16 text-center cursor-pointer transition-all duration-200
          ${
            isDragActive
              ? "border-green-500 bg-green-50 shadow-lg"
              : "border-slate-300 bg-white hover:border-green-400 hover:shadow-md"
          }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-3">
          <svg
            className={`w-14 h-14 ${isDragActive ? "text-green-500" : "text-slate-400"}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <div>
            <p className="text-lg font-medium text-slate-700">
              {isDragActive ? "Drop PDF here..." : "Drag & drop your PDF here"}
            </p>
            <p className="text-sm text-slate-400 mt-1">
              or click to select (max 100MB)
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      {files.length > 0 && (
        <div className="mt-6 bg-white rounded-xl border p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <div>
                <p className="text-sm font-medium text-slate-700">{files[0].name}</p>
                <p className="text-xs text-slate-400">
                  {(files[0].size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            <button
              onClick={removeFile}
              disabled={parsing}
              className="text-slate-400 hover:text-red-500 px-2 text-lg transition"
            >
              ✕
            </button>
          </div>

          <div className="mt-4 flex gap-3">
            <button
              onClick={handleParse}
              disabled={parsing}
              className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2"
            >
              {parsing ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Parsing...
                </>
              ) : (
                "🔍 Parse PDF"
              )}
            </button>

            {data.length > 0 && (
              <button
                onClick={handleExportExcel}
                disabled={converting}
                className="bg-green-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2"
              >
                {converting ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Converting...
                  </>
                ) : (
                  "📥 Download Excel"
                )}
              </button>
            )}
          </div>

          {parsing && (
            <div className="mt-4">
              <div className="w-full bg-slate-200 rounded-full h-2.5">
                <div
                  className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-slate-400 mt-1 text-right">{progress}%</p>
            </div>
          )}
        </div>
      )}

      {data.length > 0 && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-slate-700">
              Preview — {data.length} page{data.length > 1 ? "s" : ""} extracted
            </h2>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {data.map((row, idx) => (
              <div key={idx} className="bg-white rounded-lg border overflow-hidden">
                <div className="bg-slate-50 px-4 py-2 border-b text-sm font-medium text-slate-500 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">
                    {row.page}
                  </span>
                  Page {row.page}
                </div>
                <pre className="p-4 text-sm whitespace-pre-wrap font-[Noto_Sans_Bengali] leading-relaxed max-h-40 overflow-y-auto text-slate-700">
                  {row.text}
                </pre>
              </div>
            ))}
          </div>
        </div>
      )}

      {!files.length && !data.length && (
        <div className="mt-8 bg-white rounded-xl border p-6">
          <h3 className="font-semibold text-slate-700 mb-3">How it works:</h3>
          <ol className="space-y-2 text-sm text-slate-600 list-decimal list-inside">
            <li>Upload a PDF file by dragging & dropping or clicking</li>
            <li>Click <strong>&quot;Parse PDF&quot;</strong> to extract all text</li>
            <li>Review the extracted text in the preview</li>
            <li>Click <strong>&quot;Download Excel&quot;</strong> to get your .xlsx file</li>
          </ol>
        </div>
      )}
    </div>
  );
}

async function parsePDF(file: File, onProgress: (pct: number) => void): Promise<ParsedRow[]> {
  const pdfjsLib = await import("pdfjs-dist");
  pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.0.379/pdf.worker.min.mjs";

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const rows: ParsedRow[] = [];

  for (let i = 1; i <= pdf.numPages; i++) {
    onProgress(Math.round((i / pdf.numPages) * 100));
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    let lastY = -1;
    let text = "";

    for (const item of content.items as any[]) {
      const y = Math.round(item.transform[5] * 10) / 10;
      if (lastY !== -1 && Math.abs(y - lastY) > 2) text += "\n";
      else if (text.length > 0) text += " ";
      text += item.str;
      lastY = y;
    }

    rows.push({ page: i, text: normalizeBengali(text) || "[No extractable text]" });
  }

  return rows;
}