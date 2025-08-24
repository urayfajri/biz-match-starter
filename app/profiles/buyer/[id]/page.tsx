import { mockBuyers } from "@/data/mockBuyers";
import { notFound } from "next/navigation";

export default function BuyerProfile({ params }: { params: { id: string } }) {
  const buyer = mockBuyers.find(b => b.id === params.id);
  if (!buyer) return notFound();
  return (
    <div className="grid gap-6">
      <div className="card p-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-sm text-slate-500">{buyer.firm}</div>
            <h1 className="text-xl font-semibold">{buyer.name}</h1>
          </div>
          <button className="btn-primary">Invite to Deal</button>
        </div>
        <p className="mt-2 text-slate-700">{buyer.summary}</p>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          <Field label="Deal Size" value={buyer.dealSize} />
          <Field label="Timeline" value={buyer.timeline} />
          <Field label="Location" value={buyer.location} />
          <Field label="Experience" value={buyer.experience} />
        </div>
        <div className="mt-6">
          <div className="mb-2 text-sm font-medium">Industry Interests</div>
          <div className="flex flex-wrap gap-2">
            {buyer.interests.map(i => <span key={i} className="badge">{i}</span>)}
          </div>
        </div>
        <div className="mt-6 rounded-xl border p-4 text-sm">
          <div className="font-medium">AI Fit Score</div>
          <div className="mt-1 text-slate-600">High alignment with SaaS (85%) and Marketplace (73%).</div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border p-3">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="font-medium">{value}</div>
    </div>
  );
}
