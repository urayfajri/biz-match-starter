"use client";
import { useState } from "react";
import { OnboardingStepper } from "@/components/OnboardingStepper";

export default function BuyerOnboarding() {
  const steps = ["Preferences", "Budget", "Timeline", "Experience"];
  const [data, setData] = useState<any>({ industries: [], budget: [200000, 2000000], timeline: "3-6 months", experience: "First-time buyer" });
  const [index, setIndex] = useState(0);

  return (
    <div className="card p-6">
      <h1 className="text-lg font-semibold">Buyer Onboarding</h1>
      <OnboardingStepper steps={steps} currentStep={index} />
      <div className="mt-4 grid gap-4">
        {index === 0 && (
          <div className="grid gap-2">
            <label className="label">Industries of Interest</label>
            <div className="flex flex-wrap gap-2">
              {["SaaS", "E-commerce", "Manufacturing", "Healthcare", "F&B"].map((i) => (
                <button key={i} onClick={() => setData((d: any) => ({...d, industries: d.industries.includes(i) ? d.industries.filter((x:string)=>x!==i) : [...d.industries, i]}))} className={`chip ${data.industries.includes(i) ? "bg-brand-100 text-brand-800" : ""}`}>{i}</button>
              ))}
            </div>
          </div>
        )}
        {index === 1 && (
          <div className="grid gap-2">
            <label className="label">Typical Deal Size</label>
            <div className="flex items-center gap-2">
              <input type="number" className="input" value={data.budget[0]} onChange={(e)=>setData({...data, budget:[Number(e.target.value), data.budget[1]]})} />
              <span className="text-sm text-slate-500">to</span>
              <input type="number" className="input" value={data.budget[1]} onChange={(e)=>setData({...data, budget:[data.budget[0], Number(e.target.value)]})} />
            </div>
          </div>
        )}
        {index === 2 && (
          <div className="grid gap-2">
            <label className="label">Target Timeline</label>
            <select className="input" value={data.timeline} onChange={(e)=>setData({...data, timeline:e.target.value})}>
              {["< 3 months", "3-6 months", "6-12 months", "> 12 months"].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
        )}
        {index === 3 && (
          <div className="grid gap-2">
            <label className="label">Acquisition Experience</label>
            <select className="input" value={data.experience} onChange={(e)=>setData({...data, experience:e.target.value})}>
              {["First-time buyer", "Some experience", "Experienced (3+ deals)"].map(t => <option key={t}>{t}</option>)}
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
