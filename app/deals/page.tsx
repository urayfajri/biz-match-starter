import Link from "next/link";
import { mockDeals } from "@/data/mockDeals";
import { DealHealth } from "@/components/DealHealth";

export default function DealsPage() {
  return (
    <div className="grid gap-4">
      <h1 className="text-xl font-semibold">Deals</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {mockDeals.map((d) => (
          <div className="card p-4" key={d.id}>
            <div className="mb-1 text-sm text-slate-500">{d.name}</div>
            <div className="mb-3 text-xs text-slate-500">{d.stage}</div>
            <div className="flex items-center justify-between">
              <DealHealth health={d.health} />
              <Link href={`/deals/${d.id}`} className="text-sm text-brand-700 hover:underline">Open</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
