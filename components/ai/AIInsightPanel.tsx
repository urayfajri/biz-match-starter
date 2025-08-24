export function AIInsightPanel({ className = "" }: { className?: string }) {
  return (
    <div className={`${className}`}>
      <h2 className="text-lg font-semibold">AI Insights</h2>
      <p className="mt-1 text-sm text-slate-600">
        Your pipeline looks healthiest in SaaS and F&B. We recommend prioritizing diligence on 2 deals at risk.
      </p>
      <div className="mt-3 rounded-xl border p-3 text-sm">
        <div className="font-medium">At-risk deals</div>
        <ul className="mt-1 list-disc pl-6 text-slate-600">
          <li>Deal #102: No NDA after 7 days</li>
          <li>Deal #108: Document requests overdue</li>
        </ul>
      </div>
    </div>
  );
}
