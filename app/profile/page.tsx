export default function ProfilePage() {
  return (
    <div className="card p-6">
      <h1 className="text-xl font-semibold">Profile</h1>
      <p className="mt-1 text-slate-600">Edit your account details and upload documents.</p>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="label">Display Name</label>
          <input className="input" placeholder="Alex Kim" />
        </div>
        <div>
          <label className="label">Company</label>
          <input className="input" placeholder="Blue Ridge Capital" />
        </div>
        <div className="md:col-span-2">
          <label className="label">Bio</label>
          <textarea className="input min-h-[120px]" placeholder="Tell us about your acquisition goals..." />
        </div>
      </div>
      <div className="mt-6">
        <button className="btn-primary">Save Changes</button>
      </div>
    </div>
  );
}
