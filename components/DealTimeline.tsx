"use client";
import { useState } from "react";

type Deal = {
  id: string;
  name: string;
  stage: string;
  health: number;
};

const steps = [
  { key: "nda", title: "NDA", description: "Mutual NDA signing" },
  { key: "docs", title: "Document Room", description: "Share and review financials" },
  { key: "dd", title: "Due Diligence", description: "Financial, legal, technical" },
  { key: "neg", title: "Negotiation", description: "LOI and Purchase Agreement" },
  { key: "close", title: "Closing", description: "Escrow and handover" }
];

export function DealTimeline({ deal }: { deal: Deal }) {
  const [active, setActive] = useState("nda");
  return (
    <div className="card p-6">
      <h2 className="text-lg font-semibold mb-4">Acquisition Workflow</h2>
      <div className="flex flex-wrap items-center gap-3">
        {steps.map((s, i) => (
          <button key={s.key} onClick={()=>setActive(s.key)} className={`rounded-full px-4 py-2 text-sm ${active===s.key? "bg-brand-600 text-white":"bg-slate-100"}`}>
            {i+1}. {s.title}
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-2xl border p-4">
        {active === "nda" && <NDASection />}
        {active === "docs" && <DocsSection />}
        {active === "dd" && <DDSection />}
        {active === "neg" && <NegotiationSection />}
        {active === "close" && <ClosingSection />}
      </div>
    </div>
  );
}

function NDASection() {
  return (
    <div className="grid gap-3">
      <div className="text-sm text-slate-600">Send, sign, and track NDA status.</div>
      <div className="flex gap-2">
        <button className="btn-primary">Generate NDA</button>
        <button className="btn-ghost">Upload Signed NDA</button>
      </div>
    </div>
  );
}

function DocsSection() {
  return (
    <div className="grid gap-3">
      <div className="text-sm text-slate-600">Upload financial statements, bank statements, tax docs.</div>
      <div className="flex gap-2">
        <button className="btn-ghost">Open Data Room</button>
        <button className="btn-primary">AI Summarize</button>
      </div>
      <ul className="mt-2 list-disc pl-6 text-sm text-slate-600">
        <li>AI highlights revenue trends and anomalies</li>
        <li>Auto-redact PII on request sharing</li>
      </ul>
    </div>
  );
}

function DDSection() {
  return (
    <div className="grid gap-3">
      <div className="text-sm text-slate-600">Track diligence tasks with owners and due dates.</div>
      <div className="rounded-xl border p-3">
        <div className="flex items-center justify-between text-sm">
          <span>Financial model review</span>
          <span className="badge">Due: in 5d</span>
        </div>
      </div>
      <div className="rounded-xl border p-3">
        <div className="flex items-center justify-between text-sm">
          <span>Legal contracts audit</span>
          <span className="badge">Due: in 8d</span>
        </div>
      </div>
      <button className="btn-primary w-fit">Add task</button>
    </div>
  );
}

function NegotiationSection() {
  return (
    <div className="grid gap-3">
      <div className="text-sm text-slate-600">Compare term versions and run valuation scenarios.</div>
      <div className="flex gap-2">
        <button className="btn-ghost">Upload LOI</button>
        <button className="btn-primary">Valuation Helper</button>
      </div>
      <div className="rounded-xl border p-3 text-sm">
        <div className="font-medium">AI Suggestions</div>
        <ul className="mt-1 list-disc pl-6 text-slate-600">
          <li>Flag unusual earn-out clauses</li>
          <li>Suggest market median multiples</li>
        </ul>
      </div>
    </div>
  );
}

function ClosingSection() {
  return (
    <div className="grid gap-3">
      <div className="text-sm text-slate-600">Checklist to finalize escrow and handover.</div>
      <div className="rounded-xl border p-3 text-sm">
        <ul className="list-disc pl-6">
          <li>Escrow funded</li>
          <li>Signature packet completed</li>
          <li>Transition plan scheduled</li>
        </ul>
      </div>
      <button className="btn-primary w-fit">Mark as Complete</button>
    </div>
  );
}
