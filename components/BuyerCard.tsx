import Link from "next/link";

export type Buyer = {
  id: string;
  name: string;
  firm: string;
  interests: string[];
  dealSize: string;
  timeline: string;
  location: string;
  experience: string;
  summary: string;
};

export function BuyerCard({ buyer }: { buyer: Buyer }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-slate-500">{buyer.firm}</div>
          <h3 className="text-lg font-semibold">{buyer.name}</h3>
        </div>
        <Link href={`/profiles/buyer/${buyer.id}`} className="text-sm text-brand-700 hover:underline">Full profile</Link>
      </div>
      <p className="mt-2 text-sm text-slate-600">{buyer.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {buyer.interests.map((i) => <span key={i} className="badge">{i}</span>)}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <Field label="Deal Size" value={buyer.dealSize} />
        <Field label="Timeline" value={buyer.timeline} />
        <Field label="Location" value={buyer.location} />
        <Field label="Experience" value={buyer.experience} />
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
