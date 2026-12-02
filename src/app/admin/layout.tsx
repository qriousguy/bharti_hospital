"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  Video,
  FileText,
  Tag,
  MessageSquare,
  LogOut,
  Stethoscope,
  PlusCircle,
  UserCheck,
  KeyRound,
} from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // ALL HOOKS MUST RUN UNCONDITIONALLY ON EVERY RENDER
  useEffect(() => {
    if (pathname === "/admin/login") {
      setLoading(false);
      return;
    }
    checkAuth();
  }, [pathname]);

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      if (res.ok && data.authenticated) {
        setUser(data.user);
      } else {
        router.push("/admin/login");
      }
    } catch {
      router.push("/admin/login");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  };

  // Conditional rendering ONLY AFTER all React hooks have run
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="h-screen w-screen bg-slate-50 text-slate-700 flex items-center justify-center font-sans overflow-hidden">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-bharti-700 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-semibold text-slate-500">Loading Bharti Hospital Admin Portal...</span>
        </div>
      </div>
    );
  }

  const navItems = [
    { href: "/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/admin/doctors", label: "Founders Bios", icon: UserCheck },
    { href: "/admin/blogs", label: "Blogs & Articles", icon: BookOpen },
    { href: "/admin/videos", label: "Video Talks", icon: Video },
    { href: "/admin/research", label: "Research Papers", icon: FileText },
    { href: "/admin/tags", label: "Specialties & Tags", icon: Tag },
    { href: "/admin/inquiries", label: "Patient Inquiries", icon: MessageSquare },
    { href: "/admin/change-password", label: "Change Password", icon: KeyRound },
  ];

  return (
    <div className="h-screen w-screen bg-slate-50 text-slate-900 flex flex-col md:flex-row font-sans selection:bg-bharti-500 selection:text-white overflow-hidden">
      {/* Light Clean Fixed Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-white border-r border-slate-200 flex flex-col justify-between shrink-0 shadow-xs z-20 h-full overflow-y-auto">
        <div>
          {/* Header Logo */}
          <div className="p-6 border-b border-slate-100 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-bharti-900 flex items-center justify-center text-white shadow-md">
              <Stethoscope className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <span className="font-bold text-sm font-sans text-bharti-950 block tracking-tight">
                Bharti Hospital
              </span>
              <span className="text-[10px] text-cyan-700 font-semibold tracking-wider uppercase">
                Admin Control Portal
              </span>
            </div>
          </div>

          {/* Quick Create Action Button */}
          <div className="p-4 border-b border-slate-100">
            <Link
              href="/admin/blogs/new"
              className="w-full py-2.5 px-4 bg-bharti-900 hover:bg-bharti-800 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <PlusCircle className="w-4 h-4 text-cyan-400" />
              <span>Create New Posting</span>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    active
                      ? "bg-bharti-50 text-bharti-900 border border-bharti-200/80 shadow-xs font-bold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${active ? "text-bharti-700" : "text-slate-400"}`} />
                    <span>{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-100">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
          >
            <LogOut className="w-4 h-4 text-rose-600" />
            <span>Logout Account</span>
          </button>
        </div>
      </aside>

      {/* Main CRM Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-50 h-full overflow-hidden">
        {/* Top Executive Header */}
        <header className="h-16 shrink-0 bg-white border-b border-slate-200 px-6 sm:px-8 flex items-center justify-between shadow-xs z-10">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider hidden sm:inline">
              Control Panel
            </span>
            <span className="text-slate-300 hidden sm:inline">•</span>
            <span className="text-xs font-semibold text-slate-800">
              {pathname === "/admin"
                ? "Dashboard Overview"
                : pathname.startsWith("/admin/doctors")
                  ? "Founders & Doctor Bios"
                  : pathname.startsWith("/admin/blogs")
                    ? "Blogs & Clinical Insights"
                    : pathname.startsWith("/admin/videos")
                      ? "Video Talks & CME"
                      : pathname.startsWith("/admin/research")
                        ? "Research Publications"
                        : pathname.startsWith("/admin/tags")
                          ? "Specialties & Tags Taxonomy"
                          : pathname.startsWith("/admin/inquiries")
                            ? "Patient Inquiries"
                            : pathname.startsWith("/admin/change-password")
                              ? "Change Password"
                              : "Admin"}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <Link
              href="/admin/change-password"
              className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs transition-colors"
              title="Change Account Password"
            >
              <KeyRound className="w-3.5 h-3.5 text-bharti-700" />
              <span className="hidden sm:inline">Change Password</span>
            </Link>

            <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
              <UserCheck className="w-3.5 h-3.5 text-bharti-700" />
              <span className="font-semibold text-slate-800">
                {user?.name || "Dr. Admin"}
              </span>
            </div>
          </div>
        </header>

        {/* Main Content Workspace - Internal Scroll Only */}
        <main className="flex-1 p-3 sm:p-6 max-w-7xl w-full mx-auto space-y-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
