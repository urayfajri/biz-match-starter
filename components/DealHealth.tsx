export function DealHealth({ health }: { health: number }) {
  const label = health > 75 ? "High" : health > 45 ? "Medium" : "Low";
  return (
    <div className="flex items-center gap-2">
      <div className="h-2 w-24 overflow-hidden rounded bg-slate-200">
        <div className={`h-full`} style={{ width: `${health}%`, background: health > 75 ? "#14b8a6" : health > 45 ? "#f59e0b" : "#ef4444" }} />
      </div>
      <span className="text-xs text-slate-600">{label} · {health}%</span>
    </div>
  );
}
