"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

interface Lead {
  id: string;
  created_at: string;
  contact_info: string;
  source_page: string;
  guide_sent: boolean;
  status: string;
}

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  priority_waitlist: { bg: "bg-blue-50", text: "text-blue-700" },
  contacted: { bg: "bg-amber-50", text: "text-amber-700" },
  enrolled: { bg: "bg-green-50", text: "text-green-700" },
  declined: { bg: "bg-red-50", text: "text-red-600" },
};

const STATUS_OPTIONS = ["priority_waitlist", "contacted", "enrolled", "declined"];
const ADMIN_PASSWORD = "SMBC_Admin#2026!";

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/sapi/leads", {
        headers: { "x-admin-password": ADMIN_PASSWORD },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? `HTTP ${res.status}`);
      setLeads(data.leads ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authed) fetchLeads();
  }, [authed, fetchLeads]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setAuthed(true);
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    setUpdatingStatus(id);
    await fetch("/sapi/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-password": ADMIN_PASSWORD },
      body: JSON.stringify({ id, status }),
    });
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    setUpdatingStatus(null);
  };

  const deleteLead = async (id: string) => {
    setDeleting(id);
    await fetch(`/sapi/leads/${id}`, {
      method: "DELETE",
      headers: { "x-admin-password": ADMIN_PASSWORD },
    });
    setLeads((prev) => prev.filter((l) => l.id !== id));
    setDeleting(null);
    setConfirmDelete(null);
  };

  const filtered = leads.filter((l) => {
    const matchFilter = filter === "all" || l.status === filter;
    const matchSearch = !search || l.contact_info.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const stats = {
    total: leads.length,
    today: leads.filter((l) => new Date(l.created_at).toDateString() === new Date().toDateString()).length,
    waitlist: leads.filter((l) => l.status === "priority_waitlist").length,
    enrolled: leads.filter((l) => l.status === "enrolled").length,
  };

  /* ── LOGIN ── */
  if (!authed) {
    return (
      <div
        className="min-h-screen flex items-center justify-center relative px-4"
        style={{ backgroundImage: "url(/campus.jpg)", backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="absolute inset-0" style={{ background: "rgba(9,20,46,0.90)" }} />
        <div className="relative z-10 w-full max-w-sm">
          <div className="text-center mb-8">
            <Image src="/logo.png" alt="SMBC" width={110} height={55} className="object-contain mx-auto mb-5" style={{ maxHeight: 55, width: "auto" }} />
            <h1 className="font-playfair text-white text-2xl sm:text-3xl font-bold">Admin Portal</h1>
            <p className="font-inter text-white/40 text-sm mt-2">Admissions Lead Management · 2026</p>
          </div>
          <form onSubmit={handleLogin} className="bg-white">
            <div className="h-1 bg-gradient-to-r from-[#D4AF37] via-[#f5d980] to-[#D4AF37]" />
            <div className="p-7 sm:p-8">
              <label className="font-inter text-[#1a3a6b] text-[10px] uppercase tracking-widest block mb-3" style={{ letterSpacing: "0.18em" }}>
                Access Password
              </label>
              <div className="border-b-2 transition-colors duration-300 mb-6" style={{ borderColor: authError ? "#ef4444" : "#e5e7eb" }}>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => { setPasswordInput(e.target.value); setAuthError(false); }}
                  placeholder="Enter admin password"
                  className="w-full pb-3 font-inter text-gray-800 text-sm bg-transparent outline-none placeholder-gray-300"
                  autoFocus
                  autoComplete="current-password"
                />
              </div>
              {authError && <p className="font-inter text-red-500 text-xs mb-5">Incorrect password. Please try again.</p>}
              <button
                type="submit"
                className="w-full bg-[#1a3a6b] text-white font-inter font-semibold py-4 text-[10px] uppercase tracking-widest hover:bg-[#0f2548] active:scale-[0.98] transition-all duration-300 cursor-pointer"
                style={{ letterSpacing: "0.18em" }}
              >
                Access Dashboard
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  /* ── DASHBOARD ── */
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#0f2548] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <Image src="/logo.png" alt="SMBC" width={70} height={35} className="object-contain shrink-0" style={{ maxHeight: 35, width: "auto" }} />
            <div className="border-l border-white/20 pl-3 sm:pl-4 min-w-0">
              <h1 className="font-playfair text-white text-base sm:text-lg font-bold">Admin Dashboard</h1>
              <p className="font-inter text-white/35 text-xs hidden sm:block">Admissions Lead Management · 2026</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchLeads}
              disabled={loading}
              className="hidden sm:flex items-center gap-2 border border-white/20 text-white/60 hover:text-white hover:border-white/40 font-inter text-xs px-3 py-2 transition-all duration-200 cursor-pointer"
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={loading ? "animate-spin" : ""}>
                <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
              Refresh
            </button>
            <button onClick={() => setAuthed(false)} className="font-inter text-white/35 hover:text-white text-xs transition-colors cursor-pointer">
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {[
            { label: "Total Leads", value: stats.total, color: "#1a3a6b" },
            { label: "Today", value: stats.today, color: "#2a52a0" },
            { label: "Waitlist", value: stats.waitlist, color: "#D4AF37" },
            { label: "Enrolled", value: stats.enrolled, color: "#16a34a" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white border border-gray-100 p-4 sm:p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: stat.color }} />
              <p className="font-inter text-gray-400 text-[10px] uppercase tracking-widest mb-1" style={{ letterSpacing: "0.14em" }}>{stat.label}</p>
              <p className="font-playfair text-[#0f2548] text-3xl sm:text-4xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="bg-white border border-gray-100 p-3 sm:p-4 mb-3 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5 border-b border-gray-200 pb-1 w-full sm:max-w-xs">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search contact..."
              className="font-inter text-sm text-gray-700 bg-transparent outline-none w-full placeholder-gray-300"
            />
          </div>
          <div className="flex gap-1 flex-wrap">
            {["all", ...STATUS_OPTIONS].map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className="font-inter text-[10px] px-2.5 py-1.5 transition-all duration-200 cursor-pointer capitalize border"
                style={{
                  background: filter === s ? "#1a3a6b" : "transparent",
                  color: filter === s ? "#fff" : "#6b7280",
                  borderColor: filter === s ? "#1a3a6b" : "#e5e7eb",
                  letterSpacing: "0.05em",
                }}
              >
                {s.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 p-4 mb-4 font-inter text-red-700 text-sm rounded">
            {error}
          </div>
        )}

        {/* Table */}
        {loading && !leads.length ? (
          <div className="bg-white border border-gray-100 p-12 sm:p-16 text-center">
            <div className="inline-block w-7 h-7 border-2 border-[#1a3a6b] border-t-transparent rounded-full animate-spin mb-4" />
            <p className="font-inter text-gray-400 text-sm">Connecting to Supabase...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-gray-100 p-12 sm:p-16 text-center">
            <p className="font-playfair text-[#0f2548] text-xl sm:text-2xl font-bold mb-2">No leads found</p>
            <p className="font-inter text-gray-400 text-sm">
              {search ? "Adjust your search." : "No sign-ups yet. Share the admissions overlay!"}
            </p>
          </div>
        ) : (
          <div className="bg-white border border-gray-100 overflow-x-auto">
            <table className="w-full min-w-[540px]">
              <thead>
                <tr className="border-b border-gray-100">
                  {["Contact", "Date", "Status", ""].map((h) => (
                    <th key={h} className="font-inter text-gray-400 text-[10px] uppercase tracking-widest text-left px-4 sm:px-6 py-3 sm:py-4" style={{ letterSpacing: "0.14em" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((lead, i) => {
                  const colors = STATUS_COLORS[lead.status] ?? STATUS_COLORS.priority_waitlist;
                  const date = new Date(lead.created_at);
                  return (
                    <tr key={lead.id} className={`border-b border-gray-50 hover:bg-gray-50/60 transition-colors ${i % 2 === 0 ? "" : "bg-gray-50/30"}`}>
                      <td className="px-4 sm:px-6 py-3 sm:py-4">
                        <span className="font-inter text-[#0f2548] text-sm font-medium">{lead.contact_info}</span>
                      </td>
                      <td className="px-4 sm:px-6 py-3 sm:py-4">
                        <p className="font-inter text-gray-600 text-sm whitespace-nowrap">
                          {date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
                        </p>
                        <p className="font-inter text-gray-400 text-xs">{date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</p>
                      </td>
                      <td className="px-4 sm:px-6 py-3 sm:py-4">
                        <select
                          value={lead.status}
                          onChange={(e) => updateStatus(lead.id, e.target.value)}
                          disabled={updatingStatus === lead.id}
                          className={`font-inter text-xs px-2 sm:px-3 py-1.5 border-0 outline-none cursor-pointer ${colors.bg} ${colors.text}`}
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>{s.replace("_", " ")}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 sm:px-6 py-3 sm:py-4 text-right">
                        {confirmDelete === lead.id ? (
                          <div className="flex items-center gap-2 justify-end">
                            <span className="font-inter text-red-500 text-xs hidden sm:inline">Delete?</span>
                            <button onClick={() => deleteLead(lead.id)} disabled={deleting === lead.id} className="font-inter text-xs text-red-600 hover:text-red-800 font-semibold cursor-pointer">
                              {deleting === lead.id ? "..." : "Yes"}
                            </button>
                            <button onClick={() => setConfirmDelete(null)} className="font-inter text-xs text-gray-400 hover:text-gray-600 cursor-pointer">No</button>
                          </div>
                        ) : (
                          <button onClick={() => setConfirmDelete(lead.id)} className="text-gray-300 hover:text-red-400 transition-colors cursor-pointer p-1">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                              <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                            </svg>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="px-4 sm:px-6 py-3 border-t border-gray-50 flex items-center justify-between flex-wrap gap-2">
              <p className="font-inter text-gray-400 text-xs">{filtered.length} of {leads.length} lead{leads.length !== 1 ? "s" : ""}</p>
              <p className="font-inter text-gray-300 text-xs">Supabase · prospective_students_2026</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
