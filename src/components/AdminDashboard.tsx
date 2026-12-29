"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Lock,
  LogOut,
  MessageCircle,
  Plus,
  ShoppingBag,
  Trash2,
  Users,
} from "lucide-react";
import type { AdminBooking, AdminLead, AdminOrder } from "@/lib/store-db";
import type { ProductType, StoreProduct } from "@/lib/products";

interface AdminPayload {
  leads: AdminLead[];
  bookings: AdminBooking[];
  orders: AdminOrder[];
  products: StoreProduct[];
  analytics: {
    totalVisits: number;
    mobilePercent: number;
    topSources: { source: string; count: number }[];
    topPages: { path: string; count: number }[];
  };
  databaseMode: string;
}

type TabKey = "overview" | "leads" | "bookings" | "orders" | "products";

export function AdminDashboard() {
  const [password, setPassword] = useState("");
  const [authedPass, setAuthedPass] = useState<string | null>(null);
  const [data, setData] = useState<AdminPayload | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<TabKey>("overview");

  // New Course / PDF Upload Form State
  const [newTitle, setNewTitle] = useState("");
  const [newSubtitle, setNewSubtitle] = useState("");
  const [newType, setNewType] = useState<ProductType>("video-course");
  const [newPriceNGN, setNewPriceNGN] = useState("35000");
  const [newPriceUSD, setNewPriceUSD] = useState("25");
  const [newPaystackUrl, setNewPaystackUrl] = useState("");
  const [newVideoUrl, setNewVideoUrl] = useState("");
  const [newDownloadUrl, setNewDownloadUrl] = useState("");
  const [savingProduct, setSavingProduct] = useState(false);

  async function fetchDashboard(pass: string) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin", {
        headers: { "x-admin-pass": pass },
      });
      if (!res.ok) {
        setError("Incorrect passcode. Please try again.");
        setLoading(false);
        return;
      }
      const json = (await res.json()) as AdminPayload;
      setData(json);
      setAuthedPass(pass);
    } catch {
      setError("Could not reach server.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    await fetchDashboard(password);
  }

  async function updateStatus(
    entity: "lead" | "booking" | "order",
    id: string,
    status: string
  ) {
    if (!authedPass) return;
    await fetch("/api/admin", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-pass": authedPass,
      },
      body: JSON.stringify({ entity, id, status }),
    });
    await fetchDashboard(authedPass);
  }

  async function updateProductPrice(
    slug: string,
    priceNGN: number,
    paystackUrl?: string
  ) {
    if (!authedPass) return;
    await fetch("/api/admin", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-pass": authedPass,
      },
      body: JSON.stringify({
        entity: "product",
        id: slug,
        priceNGN,
        paystackUrl,
      }),
    });
    await fetchDashboard(authedPass);
  }

  async function handleCreateProduct(e: React.FormEvent) {
    e.preventDefault();
    if (!authedPass || !newTitle.trim()) return;
    setSavingProduct(true);
    try {
      await fetch("/api/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-pass": authedPass,
        },
        body: JSON.stringify({
          title: newTitle.trim(),
          subtitle: newSubtitle.trim(),
          type: newType,
          priceNGN: Number(newPriceNGN),
          priceUSD: Number(newPriceUSD),
          paystackUrl: newPaystackUrl.trim() || undefined,
          videoUrl: newVideoUrl.trim() || undefined,
          downloadUrl: newDownloadUrl.trim() || undefined,
        }),
      });
      setNewTitle("");
      setNewSubtitle("");
      setNewPaystackUrl("");
      setNewVideoUrl("");
      setNewDownloadUrl("");
      await fetchDashboard(authedPass);
    } finally {
      setSavingProduct(false);
    }
  }

  async function deleteRecord(
    entity: "lead" | "booking" | "product",
    id: string
  ) {
    if (!authedPass) return;
    await fetch(`/api/admin?entity=${entity}&id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { "x-admin-pass": authedPass },
    });
    await fetchDashboard(authedPass);
  }

  function buildWhatsAppLink(phone: string, name: string) {
    const clean = phone.replace(/[^\d]/g, "");
    const text = encodeURIComponent(
      `Hey ${name.split(" ")[0]}, this is Ajirenike following up on your submission.`
    );
    return `https://wa.me/${clean}?text=${text}`;
  }

  if (!authedPass || !data) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0A0A0A] px-5 pt-20 text-white">
        <div className="w-full max-w-md rounded-2xl border border-white/12 bg-[#111111] p-7 shadow-2xl sm:p-8">
          <div className="flex items-center gap-2.5 text-[#FF5500]">
            <Lock className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-[0.2em]">
              PRIVATE COMMAND CENTER
            </span>
          </div>
          <h1 className="font-display mt-3 text-2xl font-bold text-white">
            Ajirenike Admin Login
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-white/60">
            Manage traffic, CRM leads, bookings, bank transfer approvals, and
            upload/price your courses &amp; PDFs.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-white/75">
                Admin Passcode
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your admin passcode"
                className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-4 py-3 text-sm text-white outline-none focus:border-[#FF5500]"
              />
            </div>
            {error && (
              <p className="rounded-lg bg-red-500/15 px-3 py-2 text-xs text-red-300">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#FF5500] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#E64C00] disabled:opacity-50"
            >
              {loading ? "Signing In..." : "Open Command Center"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A] pb-20 pt-24 text-white sm:pt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF5500]">
              {data.databaseMode}
            </p>
            <h1 className="font-display mt-1 text-2xl font-bold sm:text-3xl">
              Ajirenike Command Center
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/store"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white hover:border-[#FF5500]"
            >
              View Store
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => {
                setAuthedPass(null);
                setData(null);
                setPassword("");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-3.5 py-2 text-xs font-semibold text-white/75 hover:border-red-500 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              Log Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {(
            [
              { id: "overview", label: "Traffic & Overview", icon: BarChart3 },
              {
                id: "leads",
                label: `Leads & CRM (${data.leads.length})`,
                icon: Users,
              },
              {
                id: "bookings",
                label: `Bookings (${data.bookings.length})`,
                icon: Calendar,
              },
              {
                id: "orders",
                label: `Orders & Transfers (${data.orders.length})`,
                icon: ShoppingBag,
              },
              {
                id: "products",
                label: `Courses & PDFs (${data.products.length})`,
                icon: BookOpen,
              },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                  tab === item.id
                    ? "bg-[#FF5500] text-white"
                    : "border border-white/12 bg-[#111111] text-white/75 hover:border-white/30"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW & TRAFFIC */}
        {tab === "overview" && (
          <div className="mt-7 space-y-6">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <div className="rounded-2xl border border-white/12 bg-[#111111] p-5">
                <p className="text-xs text-white/60">Tracked Visits</p>
                <p className="font-display mt-1 text-3xl font-bold text-white">
                  {data.analytics.totalVisits}
                </p>
                <p className="mt-1 text-[11px] text-[#FF8C52]">
                  {data.analytics.mobilePercent}% Mobile visitors
                </p>
              </div>
              <div className="rounded-2xl border border-white/12 bg-[#111111] p-5">
                <p className="text-xs text-white/60">CRM Leads</p>
                <p className="font-display mt-1 text-3xl font-bold text-white">
                  {data.leads.length}
                </p>
                <p className="mt-1 text-[11px] text-white/55">
                  Pop-up + Applications
                </p>
              </div>
              <div className="rounded-2xl border border-white/12 bg-[#111111] p-5">
                <p className="text-xs text-white/60">Strategy Bookings</p>
                <p className="font-display mt-1 text-3xl font-bold text-white">
                  {data.bookings.length}
                </p>
                <p className="mt-1 text-[11px] text-white/55">
                  90-Day Sessions
                </p>
              </div>
              <div className="rounded-2xl border border-white/12 bg-[#111111] p-5">
                <p className="text-xs text-white/60">Course &amp; PDF Orders</p>
                <p className="font-display mt-1 text-3xl font-bold text-white">
                  {data.orders.length}
                </p>
                <p className="mt-1 text-[11px] text-emerald-400">
                  Paystack + Transfers
                </p>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-white/12 bg-[#111111] p-6">
                <h2 className="font-display text-lg font-bold text-white">
                  Where Visitors Are Coming From
                </h2>
                <div className="mt-4 space-y-3">
                  {data.analytics.topSources.map((src) => {
                    const pct = Math.round(
                      (src.count / Math.max(data.analytics.totalVisits, 1)) * 100
                    );
                    return (
                      <div key={src.source}>
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-white/85">{src.source}</span>
                          <span className="text-white/60">
                            {src.count} visits ({pct}%)
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-[#FF5500]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-white/12 bg-[#111111] p-6">
                <h2 className="font-display text-lg font-bold text-white">
                  Most Visited Pages
                </h2>
                <div className="mt-4 space-y-2.5">
                  {data.analytics.topPages.map((pg) => (
                    <div
                      key={pg.path}
                      className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.02] px-4 py-2.5 text-xs"
                    >
                      <span className="font-mono text-white/85">{pg.path}</span>
                      <span className="font-bold text-[#FF8C52]">
                        {pg.count} views
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LEADS & CRM */}
        {tab === "leads" && (
          <div className="mt-7 space-y-4">
            {data.leads.map((lead) => (
              <div
                key={lead.id}
                className="rounded-2xl border border-white/12 bg-[#111111] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-bold text-white">
                        {lead.fullName}
                      </h3>
                      {lead.businessName && (
                        <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white/80">
                          {lead.businessName}
                        </span>
                      )}
                      <span className="rounded-md bg-[#FF5500]/15 px-2 py-0.5 text-[11px] font-bold text-[#FF8C52]">
                        {lead.source}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-white/65">
                      {lead.email} · {lead.whatsapp}
                      {lead.budget ? ` · Budget: ${lead.budget}` : ""}
                    </p>
                    {lead.notes && (
                      <p className="mt-2 text-xs text-white/75">{lead.notes}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={lead.status}
                      onChange={(e) =>
                        updateStatus("lead", lead.id, e.target.value)
                      }
                      className="rounded-lg border border-white/15 bg-[#0A0A0A] px-2.5 py-1.5 text-xs font-semibold text-white outline-none focus:border-[#FF5500]"
                    >
                      <option value="New">New</option>
                      <option value="Qualified">Qualified</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Paid">Paid</option>
                      <option value="Archived">Archived</option>
                    </select>

                    <a
                      href={buildWhatsAppLink(lead.whatsapp, lead.fullName)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>

                    <button
                      type="button"
                      onClick={() => deleteRecord("lead", lead.id)}
                      className="rounded-lg border border-white/12 p-1.5 text-white/55 hover:border-red-500 hover:text-red-400"
                      title="Delete lead"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: BOOKINGS */}
        {tab === "bookings" && (
          <div className="mt-7 space-y-4">
            {data.bookings.map((bk) => (
              <div
                key={bk.id}
                className="rounded-2xl border border-white/12 bg-[#111111] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-bold text-white">
                        {bk.clientName} ({bk.businessName})
                      </h3>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                          bk.paymentStatus === "Paid"
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "bg-amber-500/20 text-amber-300"
                        }`}
                      >
                        {bk.paymentStatus} · {bk.amount}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-[#FF8C52]">
                      {bk.date} at {bk.time} · {bk.service}
                    </p>
                    <p className="mt-1 text-xs text-white/65">
                      {bk.email} · {bk.whatsapp}
                    </p>
                    {bk.notes && (
                      <p className="mt-2 text-xs text-white/75">{bk.notes}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={bk.status}
                      onChange={(e) =>
                        updateStatus("booking", bk.id, e.target.value)
                      }
                      className="rounded-lg border border-white/15 bg-[#0A0A0A] px-2.5 py-1.5 text-xs font-semibold text-white outline-none focus:border-[#FF5500]"
                    >
                      <option value="Confirmed">Confirmed</option>
                      <option value="Completed">Completed</option>
                      <option value="Rescheduled">Rescheduled</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>

                    <a
                      href={buildWhatsAppLink(bk.whatsapp, bk.clientName)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>

                    <button
                      type="button"
                      onClick={() => deleteRecord("booking", bk.id)}
                      className="rounded-lg border border-white/12 p-1.5 text-white/55 hover:border-red-500 hover:text-red-400"
                      title="Delete booking"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: STORE ORDERS & BANK TRANSFER APPROVALS */}
        {tab === "orders" && (
          <div className="mt-7 space-y-4">
            {data.orders.map((ord) => (
              <div
                key={ord.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/12 bg-[#111111] p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-bold text-white sm:text-lg">
                      {ord.productTitle}
                    </h3>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                        ord.status === "Paid"
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-amber-500/20 text-amber-300"
                      }`}
                    >
                      {ord.amount} · {ord.status}
                    </span>
                    <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] text-white/75">
                      {ord.paymentMethod}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-white/65">
                    Buyer: {ord.buyerName} · {ord.email} · {ord.whatsapp}
                  </p>
                  {ord.transferRef && (
                    <p className="mt-1 text-xs font-semibold text-[#FF8C52]">
                      Transfer Ref: {ord.transferRef}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {ord.status === "Pending Verification" && (
                    <button
                      type="button"
                      onClick={() => updateStatus("order", ord.id, "Paid")}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF5500] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#E64C00]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Approve &amp; Email Access
                    </button>
                  )}

                  <a
                    href={buildWhatsAppLink(ord.whatsapp, ord.buyerName)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: UPLOAD & MANAGE COURSES & PDFs */}
        {tab === "products" && (
          <div className="mt-7 grid gap-8 lg:grid-cols-12">
            {/* Left: Upload / Create New Course or PDF */}
            <form
              onSubmit={handleCreateProduct}
              className="space-y-4 rounded-2xl border border-[#FF5500]/35 bg-[#141110] p-6 lg:col-span-5"
            >
              <div className="flex items-center gap-2 text-[#FF5500]">
                <Plus className="h-5 w-5" />
                <h2 className="font-display text-lg font-bold text-white">
                  Upload New Course or PDF
                </h2>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-white/75">
                  Product Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(["video-course", "pdf-playbook"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setNewType(t)}
                      className={`rounded-xl border py-2 text-xs font-bold ${
                        newType === t
                          ? "border-[#FF5500] bg-[#FF5500] text-white"
                          : "border-white/15 bg-[#0A0A0A] text-white/70"
                      }`}
                    >
                      {t === "video-course" ? "Video Course" : "PDF Playbook"}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-white/75">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. WhatsApp Sales Mastery"
                  className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FF5500]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-white/75">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={newSubtitle}
                  onChange={(e) => setNewSubtitle(e.target.value)}
                  placeholder="What problem does this solve for buyers?"
                  className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FF5500]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/75">
                    Price (₦ NGN)
                  </label>
                  <input
                    type="number"
                    required
                    value={newPriceNGN}
                    onChange={(e) => setNewPriceNGN(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FF5500]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/75">
                    Price ($ USD)
                  </label>
                  <input
                    type="number"
                    required
                    value={newPriceUSD}
                    onChange={(e) => setNewPriceUSD(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FF5500]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-white/75">
                  Paystack Payment Link (optional — paste anytime)
                </label>
                <input
                  type="url"
                  value={newPaystackUrl}
                  onChange={(e) => setNewPaystackUrl(e.target.value)}
                  placeholder="https://paystack.shop/pay/..."
                  className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FF5500]"
                />
              </div>

              {newType === "video-course" && (
                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/75">
                    Video Stream URL (MP4 / Cloud Link)
                  </label>
                  <input
                    type="url"
                    value={newVideoUrl}
                    onChange={(e) => setNewVideoUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FF5500]"
                  />
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-semibold text-white/75">
                  Downloadable File / PDF Link
                </label>
                <input
                  type="text"
                  value={newDownloadUrl}
                  onChange={(e) => setNewDownloadUrl(e.target.value)}
                  placeholder="/guides/my-playbook.pdf or Drive link"
                  className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#FF5500]"
                />
              </div>

              <button
                type="submit"
                disabled={savingProduct}
                className="w-full rounded-xl bg-[#FF5500] px-5 py-3 text-sm font-bold text-white hover:bg-[#E64C00] disabled:opacity-50"
              >
                {savingProduct ? "Publishing..." : "Publish to Store"}
              </button>
            </form>

            {/* Right: Existing Courses & PDFs List */}
            <div className="space-y-4 lg:col-span-7">
              {data.products.map((prod) => (
                <div
                  key={prod.slug}
                  className="rounded-2xl border border-white/12 bg-[#111111] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="rounded-md bg-[#FF5500]/15 px-2 py-0.5 text-[10px] font-bold uppercase text-[#FF8C52]">
                        {prod.type === "video-course"
                          ? "Video Course"
                          : "PDF Playbook"}
                      </span>
                      <h3 className="font-display mt-2 text-lg font-bold text-white">
                        {prod.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-white/75">
                        ₦{prod.priceNGN.toLocaleString()} / ${prod.priceUSD}
                        {prod.paystackUrl ? " · Paystack Connected" : " · Bank Transfer + Preview"}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const p = window.prompt(
                            "Enter new NGN price:",
                            String(prod.priceNGN)
                          );
                          if (p && !Number.isNaN(Number(p))) {
                            updateProductPrice(prod.slug, Number(p), prod.paystackUrl);
                          }
                        }}
                        className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-bold text-white hover:border-[#FF5500]"
                      >
                        Edit Price
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          const link = window.prompt(
                            "Paste Paystack Payment Link:",
                            prod.paystackUrl || ""
                          );
                          if (link !== null) {
                            updateProductPrice(prod.slug, prod.priceNGN, link.trim());
                          }
                        }}
                        className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-bold text-[#FF8C52] hover:border-[#FF5500]"
                      >
                        Set Paystack Link
                      </button>

                      <Link
                        href={`/store/${prod.slug}`}
                        className="rounded-lg border border-white/15 p-1.5 text-white/70 hover:border-white"
                        title="Open in Store"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => deleteRecord("product", prod.slug)}
                        className="rounded-lg border border-white/12 p-1.5 text-white/55 hover:border-red-500 hover:text-red-400"
                        title="Delete product"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
