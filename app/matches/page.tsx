"use client";
import { BuyerCard } from "@/components/BuyerCard";
import { mockBuyers } from "@/data/mockBuyers";
import { useState } from "react";

export default function MatchesPage() {
  const [index, setIndex] = useState(0);
  const buyer = mockBuyers[index % mockBuyers.length];

  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Buyer Matches</h1>
        <div className="text-sm text-slate-500">Swipe-style demo: Accept or Pass</div>
      </div>

      <div className="mx-auto max-w-xl">
        <BuyerCard buyer={buyer} />
        <div className="mt-4 flex justify-center gap-3">
          <button onClick={() => setIndex(index + 1)} className="btn-ghost">Pass</button>
          <button onClick={() => setIndex(index + 1)} className="btn-primary">Accept</button>
        </div>
      </div>
    </div>
  );
}
