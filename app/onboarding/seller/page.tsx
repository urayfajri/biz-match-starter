"use client";
import { useState } from "react";
import { OnboardingStepper } from "@/components/OnboardingStepper";

export default function SellerOnboarding() {
  const steps = ["Business", "Financials", "Preferences", "Readiness"];
  const [data, setData] = useState<any>({ sector: "SaaS", revenue: "1-5M", ebitdaMargin: 20, partialSale: true, readiness: "Exploring" });
  const [index, setIndex] = useState(0);

  return (
    <div className="card p-6">
      <h1 className="text-lg font-semibold">Seller Onboarding</h1>
      <OnboardingStepper steps={steps} currentStep={index} />
      <div className="mt-4 grid gap-4">
        {index === 0 && (
          <div className="grid gap-2">
            <label className="label">Business Sector</label>
            <select className="input" value={data.sector} onChange={(e)=>setData({...data, sector:e.target.value})}>
              {["SaaS", "Marketplace", "Manufacturing", "Healthcare", "F&B"].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
        )}
        {index === 1 && (
          <div className="grid gap-2">
            <label className="label">Annual Revenue</label>
            <select className="input" value={data.revenue} onChange={(e)=>setData({...data, revenue:e.target.value})}>
              {["< 1M", "1-5M", "5-10M", "10M+"].map(t => <option key={t}>{t}</option>)}
            </select>
            <label className="label">EBITDA Margin (%)</label>
            <input type="number" className="input" value={data.ebitdaMargin} onChange={(e)=>setData({...data, ebitdaMargin:Number(e.target.value)})} />
          </div>
        )}
        {index === 2 && (
          <div className="grid gap-2">
            <label className="label">Open to Partial Sale?</label>
            <select className="input" value={data.partialSale ? "Yes" : "No"} onChange={(e)=>setData({...data, partialSale:e.target.value==="Yes"})}>
              <option>Yes</option>
              <option>No</option>
            </select>
          </div>
        )}
        {index === 3 && (
          <div className="grid gap-2">
            <label className="label">Exit Readiness</label>
            <select className="input" value={data.readiness} onChange={(e)=>setData({...data, readiness:e.target.value})}>
              {["Exploring", "Ready in 3 months", "Ready now"].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
        )}
      </div>

      <div className="mt-6 flex justify-between">
        <button className="btn-ghost" onClick={()=>setIndex(Math.max(0, index - 1))}>Back</button>
        {index < steps.length - 1 ? (
          <button className="btn-primary" onClick={()=>setIndex(index+1)}>Next</button>
        ) : (
          <button className="btn-primary" onClick={()=>alert(JSON.stringify(data, null, 2))}>Finish</button>
        )}
      </div>
    </div>
  );
}
