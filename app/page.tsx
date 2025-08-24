import Link from "next/link";
import { DealHealth } from "@/components/DealHealth";
import { AIInsightPanel } from "@/components/ai/AIInsightPanel";
import { mockDeals } from "@/data/mockDeals";

export default function Page() {
  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-3">
        <div className="col-span-2 card p-6">
          <h1 className="text-xl font-semibold">Welcome back 👋</h1>
          <p className="mt-1 text-slate-600">
            Continue where you left off or explore new matches tailored for you.
          </p>
          <div className="mt-4 flex gap-2">
            <Link href="/matches" className="btn-primary">View Matches</Link>
            <Link href="/deals" className="btn-ghost">Open Deals</Link>
          </div>
        </div>
        <AIInsightPanel className="card p-6" />
      </div>

      <section className="card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Active Deals</h2>
          <Link href="/deals" className="text-sm text-brand-700 hover:underline">See all</Link>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {mockDeals.slice(0,3).map((d) => (
            <div key={d.id} className="rounded-2xl border bg-white p-4">
              <div className="mb-1 text-sm text-slate-500">{d.name}</div>
              <div className="flex items-center justify-between">
                <DealHealth health={d.health} />
                <Link href={`/deals/${d.id}`} className="text-sm text-brand-700 hover:underline">Open</Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
