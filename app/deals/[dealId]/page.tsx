import { DealTimeline } from "@/components/DealTimeline";
import { AIFileAnalyzer } from "@/components/ai/AIFileAnalyzer";
import { mockDeals } from "@/data/mockDeals";
import { notFound } from "next/navigation";

export default function DealPage({ params }: { params: { dealId: string } }) {
  const deal = mockDeals.find(d => d.id === params.dealId);
  if (!deal) return notFound();
  return (
    <div className="grid gap-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold">{deal.name}</h1>
          <p className="text-sm text-slate-600">Guided workflow to maximize completion</p>
        </div>
      </div>
      <DealTimeline deal={deal} />
      <AIFileAnalyzer />
    </div>
  );
}
