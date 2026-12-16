"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

const navigation = [
  { name: "Dashboard", href: "/admin", icon: "📊" },
  { name: "Experiments", href: "/admin/experiments", icon: "🧪" },
  { name: "Content Management", href: "/admin/content", icon: "📄" },
  { name: "Theory Content", href: "/admin/theory", icon: "📘" },
  { name: "Procedures", href: "/admin/procedures", icon: "📋" },
  { name: "Assessments", href: "/admin/assessments", icon: "📝" },
  { name: "Team Management", href: "/admin/team", icon: "👥" },
  { name: "Media Library", href: "/admin/media", icon: "🖼️" },
  { name: "Analytics", href: "/admin/analytics", icon: "📈" },
  { name: "Activity Logs", href: "/admin/activity", icon: "📜" },
  { name: "Settings", href: "/admin/settings", icon: "⚙️" },
];

export default function AdminLayout({
  children,
  user,
}: {
  children: ReactNode;
  user: { email?: string; fullName?: string };
}) {
  const pathname = usePathname();

  async function handleSignOut() {
    await fetch("/auth/signout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  return (
    <div className="flex min-h-screen bg-[#f7f3ed]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-[#e7ddd3] bg-white">
        <div className="sticky top-0 flex h-screen flex-col">
          {/* Header */}
          <div className="border-b border-[#e7ddd3] p-6">
            <Link href="/admin" className="block">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b2942]">
                AI-DL Virtual Lab
              </p>
              <h1 className="mt-1 text-lg font-bold text-[#35252a]">
                Admin Portal
              </h1>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto p-4">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-[#f9f3ed] text-[#842b43]"
                      : "text-[#76686b] hover:bg-[#fbf7f3] hover:text-[#35252a]"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* User info */}
          <div className="border-t border-[#e7ddd3] p-4">
            <div className="mb-3 rounded-lg bg-[#f9f5f2] p-3">
              <p className="truncate text-xs font-medium text-[#76686b]">
                Signed in as
              </p>
              <p className="truncate text-sm font-semibold text-[#35252a]">
                {user.fullName || user.email || "Administrator"}
              </p>
            </div>
            <button
              onClick={handleSignOut}
              className="w-full rounded-lg border border-[#d9c9c1] bg-white px-4 py-2 text-sm font-semibold text-[#842b43] transition hover:bg-[#fbf5f2]"
            >
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-7xl px-6 py-8">{children}</div>
      </main>
    </div>
  );
}
