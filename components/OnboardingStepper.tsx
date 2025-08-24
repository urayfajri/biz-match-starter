export function OnboardingStepper({ steps, currentStep }: { steps: string[]; currentStep: number }) {
  return (
    <ol className="mt-4 grid grid-cols-4 gap-2">
      {steps.map((s, i) => (
        <li key={s} className={`rounded-xl border px-3 py-2 text-center text-sm ${i <= currentStep ? "border-brand-300 bg-brand-50 text-brand-800" : "bg-slate-50 text-slate-500"}`}>
          {i + 1}. {s}
        </li>
      ))}
    </ol>
  );
}
