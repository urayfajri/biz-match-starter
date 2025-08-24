"use client";
import { useState } from "react";

export function AIFileAnalyzer() {
  const [files, setFiles] = useState<File[]>([]);
  const [summary, setSummary] = useState<string | null>(null);

  function onFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const f = Array.from(e.target.files || []);
    setFiles(f);
    // Placeholder: In real app, call API route to process files with AI provider.
    setSummary("AI Summary: Revenue CAGR 18%, gross margin 62%, cash conversion stable; risks: 2 large customers = 47% revenue.");
  }

  return (
    <div className="card p-6">
      <h2 className="text-lg font-semibold">AI Financial Document Analyzer</h2>
      <p className="mt-1 text-sm text-slate-600">Upload PDFs/CSVs. AI will summarize trends, anomalies, and risks.</p>
      <div className="mt-3 flex items-center gap-2">
        <input type="file" multiple className="input" onChange={onFiles} />
      </div>
      {summary && (
        <div className="mt-4 rounded-xl border p-4 text-sm">
          <div className="font-medium">Summary</div>
          <p className="mt-1 text-slate-700">{summary}</p>
        </div>
      )}
    </div>
  );
}
