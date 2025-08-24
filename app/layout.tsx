import "./globals.css";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata = {
  title: "DealMatch • Modern M&A Platform",
  description: "Connect buyers and sellers, streamline acquisitions."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50">
        <div className="flex min-h-screen">
          <aside className="hidden md:flex w-64 flex-col gap-2 border-r bg-white px-4 py-6">
            <div className="flex items-center gap-2 px-2">
              <img src="/logo.svg" alt="logo" className="h-6 w-6" />
              <span className="font-semibold">DealMatch</span>
            </div>
            <nav className="mt-6 grid gap-1 text-sm">
              <Link href="/" className="rounded-xl px-3 py-2 hover:bg-slate-100">Dashboard</Link>
              <Link href="/matches" className="rounded-xl px-3 py-2 hover:bg-slate-100">Matches</Link>
              <Link href="/deals" className="rounded-xl px-3 py-2 hover:bg-slate-100">Deals</Link>
              <Link href="/profile" className="rounded-xl px-3 py-2 hover:bg-slate-100">Profile</Link>
              <Link href="/settings" className="rounded-xl px-3 py-2 hover:bg-slate-100">Settings</Link>
            </nav>
            <div className="mt-auto rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
              <div className="font-semibold mb-1">Tips</div>
              Keep your profile complete to improve match quality.
            </div>
          </aside>
          <main className="flex-1">
            <TopBar />
            <div className="mx-auto max-w-6xl px-4 py-6">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}

function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2 md:hidden">
          <img src="/logo.svg" alt="logo" className="h-6 w-6" />
          <span className="font-semibold">DealMatch</span>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/onboarding/buyer" className="btn-ghost">Buyer Onboarding</Link>
          <Link href="/onboarding/seller" className="btn-ghost">Seller Onboarding</Link>
          <Link href="/matches" className="btn-primary">Find Matches</Link>
        </div>
      </div>
    </header>
  );
}
