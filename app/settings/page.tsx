export default function SettingsPage() {
  return (
    <div className="grid gap-6">
      <div className="card p-6">
        <h1 className="text-xl font-semibold">Settings</h1>
        <div className="mt-4 grid gap-3">
          <div className="flex items-center justify-between rounded-xl border p-3">
            <div>
              <div className="text-sm font-medium">Email Notifications</div>
              <div className="text-xs text-slate-500">Get updates on matches and deal activity</div>
            </div>
            <input type="checkbox" defaultChecked className="h-5 w-5" />
          </div>
          <div className="flex items-center justify-between rounded-xl border p-3">
            <div>
              <div className="text-sm font-medium">Digest Frequency</div>
              <div className="text-xs text-slate-500">Weekly summary of pipeline</div>
            </div>
            <select className="input w-36">
              <option>Daily</option>
              <option>Weekly</option>
              <option>Monthly</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
