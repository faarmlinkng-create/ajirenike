"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  Copy,
  ExternalLink,
  Flame,
  Instagram,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  Plus,
  Send,
  ShoppingBag,
  Trash2,
  Users,
} from "lucide-react";
import type {
  AdminBooking,
  AdminLead,
  AdminOrder,
  EmailCampaignLog,
} from "@/lib/store-db";
import type { ProductType, StoreProduct } from "@/lib/products";
import type { InstagramReel } from "@/lib/reels";
import { EMAIL_SEQUENCE_TEMPLATES } from "@/lib/email-sequences";

interface AdminPayload {
  leads: AdminLead[];
  bookings: AdminBooking[];
  orders: AdminOrder[];
  products: StoreProduct[];
  reels: InstagramReel[];
  campaigns: EmailCampaignLog[];
  analytics: {
    totalVisits: number;
    mobilePercent: number;
    topSources: { source: string; count: number }[];
    topPages: { path: string; count: number }[];
    heatmap: {
      totalClicks: number;
      topClickedButtons: { label: string; path: string; count: number }[];
      heatGrid: number[][];
      scroll50Percent: number;
      scroll90Percent: number;
      hourlyCounts: number[];
    };
    funnel: {
      visits: number;
      leads: number;
      qualified: number;
      paid: number;
      leadConversionRate: number;
    };
  };
  databaseMode: string;
}

type TabKey =
  | "overview"
  | "leads"
  | "bookings"
  | "orders"
  | "products"
  | "reels"
  | "email";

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
  const [newHighlightsText, setNewHighlightsText] = useState("");
  const [newWhoText, setNewWhoText] = useState("");
  const [courseModules, setCourseModules] = useState<
    Array<{
      title: string;
      videoUrl: string;
      duration: string;
      summary: string;
    }>
  >([{ title: "Module 1: Foundation & Core System", videoUrl: "", duration: "15 mins", summary: "" }]);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [uploadPdfMsg, setUploadPdfMsg] = useState("");
  const [savingProduct, setSavingProduct] = useState(false);

  // Instagram Reel Manager State
  const [reelTitle, setReelTitle] = useState("");
  const [reelCategory, setReelCategory] = useState("Paid Ads & Psychology");
  const [reelUrl, setReelUrl] = useState("");
  const [reelTakeaway, setReelTakeaway] = useState("");
  const [reelDuration, setReelDuration] = useState("0:60");
  const [reelThumb, setReelThumb] = useState("/images/ajirenike-portrait.jpg");
  const [savingReel, setSavingReel] = useState(false);

  // Email Broadcast Composer State
  const [emailAudience, setEmailAudience] = useState<
    "test_self" | "all" | "lead_magnet" | "qualified_application" | "nurture_lead"
  >("test_self");
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [emailCtaLabel, setEmailCtaLabel] = useState("");
  const [emailCtaUrl, setEmailCtaUrl] = useState("");
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailStatus, setEmailStatus] = useState("");
  const [copiedTplId, setCopiedTplId] = useState<string | null>(null);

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

  async function handlePdfUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !authedPass) return;
    setUploadingPdf(true);
    setUploadPdfMsg("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        headers: { "x-admin-pass": authedPass },
        body: fd,
      });
      const json = (await res.json()) as {
        ok?: boolean;
        url?: string;
        fileName?: string;
        error?: string;
      };
      if (!res.ok || !json.url) {
        setUploadPdfMsg(json.error || "Upload failed.");
      } else {
        setNewDownloadUrl(json.url);
        setUploadPdfMsg(`Uploaded "${json.fileName}" to Supabase Storage!`);
      }
    } catch {
      setUploadPdfMsg("Network error while uploading file.");
    } finally {
      setUploadingPdf(false);
    }
  }

  async function handleCreateProduct(e: React.FormEvent) {
    e.preventDefault();
    if (!authedPass || !newTitle.trim()) return;
    setSavingProduct(true);
    try {
      const highlights = newHighlightsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
      const whoItIsFor = newWhoText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);

      await fetch("/api/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-pass": authedPass,
        },
        body: JSON.stringify({
          title: newTitle.trim(),
          subtitle: newSubtitle.trim(),
          description: newSubtitle.trim(),
          type: newType,
          priceNGN: Number(newPriceNGN),
          priceUSD: Number(newPriceUSD),
          paystackUrl: newPaystackUrl.trim() || undefined,
          videoUrl: newVideoUrl.trim() || undefined,
          downloadUrl: newDownloadUrl.trim() || undefined,
          highlights,
          whoItIsFor,
          modules:
            newType === "video-course"
              ? courseModules.filter((m) => m.title.trim())
              : undefined,
        }),
      });
      setNewTitle("");
      setNewSubtitle("");
      setNewPaystackUrl("");
      setNewVideoUrl("");
      setNewDownloadUrl("");
      setNewHighlightsText("");
      setNewWhoText("");
      setUploadPdfMsg("");
      setCourseModules([
        {
          title: "Module 1: Foundation & Core System",
          videoUrl: "",
          duration: "15 mins",
          summary: "",
        },
      ]);
      await fetchDashboard(authedPass);
    } finally {
      setSavingProduct(false);
    }
  }

  async function handleCreateReel(e: React.FormEvent) {
    e.preventDefault();
    if (!authedPass || !reelTitle.trim() || !reelUrl.trim()) return;
    setSavingReel(true);
    try {
      await fetch("/api/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-pass": authedPass,
        },
        body: JSON.stringify({
          entity: "reel",
          title: reelTitle.trim(),
          category: reelCategory.trim(),
          instagramUrl: reelUrl.trim(),
          takeaway: reelTakeaway.trim(),
          duration: reelDuration.trim(),
          thumbnail: reelThumb,
        }),
      });
      setReelTitle("");
      setReelUrl("");
      setReelTakeaway("");
      await fetchDashboard(authedPass);
    } finally {
      setSavingReel(false);
    }
  }

  async function handleSendBroadcast(e: React.FormEvent) {
    e.preventDefault();
    if (!authedPass || !emailSubject.trim() || !emailBody.trim()) return;
    setSendingEmail(true);
    setEmailStatus("");
    try {
      const res = await fetch("/api/admin/broadcast", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-pass": authedPass,
        },
        body: JSON.stringify({
          subject: emailSubject.trim(),
          bodyText: emailBody.trim(),
          ctaLabel: emailCtaLabel.trim() || undefined,
          ctaUrl: emailCtaUrl.trim() || undefined,
          audience: emailAudience,
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        sentCount?: number;
        error?: string;
      };
      if (!res.ok) {
        setEmailStatus(json.error || "Could not send email.");
      } else {
        setEmailStatus(
          `Sent successfully to ${json.sentCount} recipient${json.sentCount === 1 ? "" : "s"} via Brevo!`
        );
        await fetchDashboard(authedPass);
      }
    } catch {
      setEmailStatus("Network error while sending campaign.");
    } finally {
      setSendingEmail(false);
    }
  }

  async function deleteRecord(
    entity: "lead" | "booking" | "product" | "reel",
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
              {
                id: "reels",
                label: `IG Reels (${data.reels.length})`,
                icon: Instagram,
              },
              {
                id: "email",
                label: "Email Campaigns",
                icon: Mail,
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

            {/* CONVERSION FUNNEL & SCROLL DEPTH */}
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-white/12 bg-[#111111] p-6">
                <h2 className="font-display text-lg font-bold text-white">
                  Conversion Funnel
                </h2>
                <p className="mt-1 text-xs text-white/55">
                  How visitors move from landing on ajirenike.com to paying you.
                </p>
                <div className="mt-5 space-y-3">
                  {[
                    {
                      label: "1. Website Visits",
                      val: data.analytics.funnel.visits,
                      pct: 100,
                      color: "bg-white/30",
                    },
                    {
                      label: "2. CRM Leads Captured",
                      val: data.analytics.funnel.leads,
                      pct: Math.min(
                        100,
                        Math.round(
                          (data.analytics.funnel.leads /
                            Math.max(data.analytics.funnel.visits, 1)) *
                            100
                        )
                      ),
                      color: "bg-[#FF8C52]",
                    },
                    {
                      label: "3. Qualified Applicants",
                      val: data.analytics.funnel.qualified,
                      pct: Math.min(
                        100,
                        Math.round(
                          (data.analytics.funnel.qualified /
                            Math.max(data.analytics.funnel.leads, 1)) *
                            100
                        )
                      ),
                      color: "bg-[#FF5500]",
                    },
                    {
                      label: "4. Paid Clients & Course Buyers",
                      val: data.analytics.funnel.paid,
                      pct: Math.min(
                        100,
                        Math.round(
                          (data.analytics.funnel.paid /
                            Math.max(data.analytics.funnel.leads, 1)) *
                            100
                        )
                      ),
                      color: "bg-emerald-500",
                    },
                  ].map((step) => (
                    <div key={step.label}>
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-white/85">{step.label}</span>
                        <span className="text-white/70">{step.val}</span>
                      </div>
                      <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full ${step.color}`}
                          style={{ width: `${Math.max(step.val > 0 ? 6 : 0, step.pct)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-xs">
                  <div className="rounded-xl bg-white/[0.03] p-3">
                    <p className="text-white/55">Scrolled Past 50%</p>
                    <p className="font-display mt-0.5 text-xl font-bold text-white">
                      {data.analytics.heatmap.scroll50Percent}%
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/[0.03] p-3">
                    <p className="text-white/55">Reached Bottom CTA (90%)</p>
                    <p className="font-display mt-0.5 text-xl font-bold text-[#FF8C52]">
                      {data.analytics.heatmap.scroll90Percent}%
                    </p>
                  </div>
                </div>
              </div>

              {/* CLICK HEATMAP MATRIX */}
              <div className="rounded-2xl border border-white/12 bg-[#111111] p-6">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display flex items-center gap-2 text-lg font-bold text-white">
                      <Flame className="h-5 w-5 text-[#FF5500]" />
                      Click Heatmap ({data.analytics.heatmap.totalClicks} taps)
                    </h2>
                    <p className="mt-1 text-xs text-white/55">
                      Brighter orange zones show where people tap most on your pages.
                    </p>
                  </div>
                </div>

                {(() => {
                  const maxCell = Math.max(
                    1,
                    ...data.analytics.heatmap.heatGrid.flat()
                  );
                  const rowLabels = [
                    "Top / Hero (0-20%)",
                    "Upper Mid (20-40%)",
                    "Middle (40-60%)",
                    "Lower Mid (60-80%)",
                    "Bottom CTA (80-100%)",
                  ];
                  return (
                    <div className="mt-4 space-y-2">
                      {data.analytics.heatmap.heatGrid.map((row, rIdx) => (
                        <div
                          key={rowLabels[rIdx]}
                          className="grid grid-cols-4 items-center gap-2"
                        >
                          <span className="text-[10px] font-semibold text-white/55">
                            {rowLabels[rIdx]}
                          </span>
                          {row.map((val, cIdx) => {
                            const intensity = val / maxCell;
                            const bg =
                              val === 0
                                ? "rgba(255,255,255,0.03)"
                                : `rgba(255, 85, 0, ${0.2 + intensity * 0.75})`;
                            return (
                              <div
                                key={cIdx}
                                style={{ backgroundColor: bg }}
                                className="flex h-9 items-center justify-center rounded-lg border border-white/10 text-xs font-bold text-white"
                              >
                                {val}
                              </div>
                            );
                          })}
                        </div>
                      ))}
                      <div className="grid grid-cols-4 gap-2 pt-1 text-center text-[10px] text-white/40">
                        <span />
                        <span>Left</span>
                        <span>Center</span>
                        <span>Right</span>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* TOP CLICKED BUTTONS + PEAK TRAFFIC HOURS (WAT) */}
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-white/12 bg-[#111111] p-6">
                <h2 className="font-display text-lg font-bold text-white">
                  Most Clicked Buttons &amp; Links
                </h2>
                <div className="mt-4 space-y-2.5">
                  {data.analytics.heatmap.topClickedButtons.length === 0 ? (
                    <p className="text-xs text-white/50">
                      Click data will appear automatically as visitors tap buttons
                      and links on ajirenike.com.
                    </p>
                  ) : (
                    data.analytics.heatmap.topClickedButtons.map((btn, i) => (
                      <div
                        key={`${btn.path}-${btn.label}-${i}`}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-white/[0.02] px-4 py-2.5 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-white">
                            {btn.label}
                          </p>
                          <p className="font-mono text-[10px] text-white/45">
                            {btn.path}
                          </p>
                        </div>
                        <span className="shrink-0 font-bold text-[#FF8C52]">
                          {btn.count} clicks
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-white/12 bg-[#111111] p-6">
                <h2 className="font-display text-lg font-bold text-white">
                  Peak Visitor Hours (Nigeria WAT)
                </h2>
                <p className="mt-1 text-xs text-white/55">
                  Best hours to post Reels and send email campaigns.
                </p>
                {(() => {
                  const maxHour = Math.max(
                    1,
                    ...data.analytics.heatmap.hourlyCounts
                  );
                  return (
                    <div className="mt-5 flex h-36 items-end gap-1">
                      {data.analytics.heatmap.hourlyCounts.map((cnt, hr) => {
                        const hPct = Math.round((cnt / maxHour) * 100);
                        return (
                          <div
                            key={hr}
                            className="group relative flex flex-1 flex-col items-center justify-end"
                            title={`${hr}:00 WAT — ${cnt} visits`}
                          >
                            <div
                              className="w-full rounded-t bg-[#FF5500]/80 transition-all group-hover:bg-[#FF5500]"
                              style={{ height: `${Math.max(cnt > 0 ? 12 : 4, hPct)}%` }}
                            />
                            {hr % 4 === 0 && (
                              <span className="mt-1.5 text-[9px] text-white/45">
                                {hr}h
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  );
                })()}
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
                <div className="space-y-3 rounded-xl border border-white/10 bg-[#0A0A0A]/80 p-3.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#FF8C52]">
                      Course Modules (YouTube Unlisted / Drive / MP4)
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setCourseModules((prev) => [
                          ...prev,
                          {
                            title: `Module ${prev.length + 1}: `,
                            videoUrl: "",
                            duration: "15 mins",
                            summary: "",
                          },
                        ])
                      }
                      className="rounded-lg bg-[#FF5500]/20 px-2.5 py-1 text-[11px] font-bold text-[#FF8C52] hover:bg-[#FF5500] hover:text-white"
                    >
                      + Add Module
                    </button>
                  </div>

                  {courseModules.map((mod, idx) => (
                    <div
                      key={idx}
                      className="space-y-2 rounded-xl border border-white/10 bg-[#121212] p-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-white/75">
                          Module {idx + 1}
                        </span>
                        {courseModules.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setCourseModules((prev) =>
                                prev.filter((_, i) => i !== idx)
                              )
                            }
                            className="text-[11px] font-semibold text-red-400 hover:underline"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={mod.title}
                        onChange={(e) =>
                          setCourseModules((prev) =>
                            prev.map((m, i) =>
                              i === idx ? { ...m, title: e.target.value } : m
                            )
                          )
                        }
                        placeholder={`Module ${idx + 1} title`}
                        className="w-full rounded-lg border border-white/12 bg-[#0A0A0A] px-3 py-2 text-xs text-white outline-none focus:border-[#FF5500]"
                      />
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="url"
                          value={mod.videoUrl}
                          onChange={(e) =>
                            setCourseModules((prev) =>
                              prev.map((m, i) =>
                                i === idx
                                  ? { ...m, videoUrl: e.target.value }
                                  : m
                              )
                            )
                          }
                          placeholder="YouTube / Drive / MP4 link"
                          className="col-span-2 rounded-lg border border-white/12 bg-[#0A0A0A] px-3 py-2 text-xs text-white outline-none focus:border-[#FF5500]"
                        />
                        <input
                          type="text"
                          value={mod.duration}
                          onChange={(e) =>
                            setCourseModules((prev) =>
                              prev.map((m, i) =>
                                i === idx
                                  ? { ...m, duration: e.target.value }
                                  : m
                              )
                            )
                          }
                          placeholder="15 mins"
                          className="rounded-lg border border-white/12 bg-[#0A0A0A] px-3 py-2 text-xs text-white outline-none focus:border-[#FF5500]"
                        />
                      </div>
                      <input
                        type="text"
                        value={mod.summary}
                        onChange={(e) =>
                          setCourseModules((prev) =>
                            prev.map((m, i) =>
                              i === idx ? { ...m, summary: e.target.value } : m
                            )
                          )
                        }
                        placeholder="1-line summary of what this module teaches"
                        className="w-full rounded-lg border border-white/12 bg-[#0A0A0A] px-3 py-2 text-xs text-white outline-none focus:border-[#FF5500]"
                      />
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-2 rounded-xl border border-white/10 bg-[#0A0A0A]/80 p-3.5">
                <label className="block text-xs font-bold text-white/80">
                  Upload PDF File Directly (up to 4.5MB) OR Paste Link
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="cursor-pointer rounded-lg border border-[#FF5500]/50 bg-[#FF5500]/15 px-3 py-2 text-xs font-bold text-[#FF8C52] hover:bg-[#FF5500] hover:text-white">
                    {uploadingPdf ? "Uploading PDF..." : "Choose PDF File"}
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={handlePdfUpload}
                      disabled={uploadingPdf}
                      className="hidden"
                    />
                  </label>
                  <span className="text-[11px] text-white/50">
                    or paste Google Drive / PDF link below
                  </span>
                </div>
                {uploadPdfMsg && (
                  <p className="text-[11px] font-semibold text-emerald-400">
                    {uploadPdfMsg}
                  </p>
                )}
                <input
                  type="text"
                  value={newDownloadUrl}
                  onChange={(e) => setNewDownloadUrl(e.target.value)}
                  placeholder="/guides/my-playbook.pdf or Drive link"
                  className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#FF5500]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-white/75">
                  What Buyers Will Learn (1 point per line — builds the sales page)
                </label>
                <textarea
                  rows={3}
                  value={newHighlightsText}
                  onChange={(e) => setNewHighlightsText(e.target.value)}
                  placeholder="How to write offers people buy immediately&#10;How to fix 'how much?' DMs&#10;Step-by-step follow-up templates"
                  className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2 text-xs text-white outline-none focus:border-[#FF5500]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-white/75">
                  Who This Is For (1 point per line — optional)
                </label>
                <textarea
                  rows={2}
                  value={newWhoText}
                  onChange={(e) => setNewWhoText(e.target.value)}
                  placeholder="Founders tired of inconsistent Instagram sales&#10;Brands ready to build a repeatable conversion system"
                  className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2 text-xs text-white outline-none focus:border-[#FF5500]"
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

        {/* TAB 6: INSTAGRAM REELS MANAGER */}
        {tab === "reels" && (
          <div className="mt-7 grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleCreateReel}
              className="space-y-4 rounded-2xl border border-white/12 bg-[#111111] p-6 lg:col-span-5"
            >
              <div className="flex items-center gap-2 text-[#FF5500]">
                <Instagram className="h-5 w-5" />
                <h2 className="font-display text-lg font-bold text-white">
                  Publish Instagram Reel to Homepage
                </h2>
              </div>
              <p className="text-xs leading-relaxed text-white/60">
                Paste any public Instagram Reel link from @Ajirenikebabatope + a
                short 3-line summary. Humans watch your Reel; Google &amp; ChatGPT
                index your summary.
              </p>

              <div>
                <label className="mb-1 block text-xs font-semibold text-white/75">
                  Searchable Video Title *
                </label>
                <input
                  required
                  value={reelTitle}
                  onChange={(e) => setReelTitle(e.target.value)}
                  placeholder="e.g. Why your Instagram ads only bring 'how much?' DMs"
                  className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#FF5500]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-white/75">
                  Instagram Reel URL *
                </label>
                <input
                  required
                  value={reelUrl}
                  onChange={(e) => setReelUrl(e.target.value)}
                  placeholder="https://www.instagram.com/reel/..."
                  className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#FF5500]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/75">
                    Topic Tag
                  </label>
                  <input
                    value={reelCategory}
                    onChange={(e) => setReelCategory(e.target.value)}
                    placeholder="Paid Ads & Psychology"
                    className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#FF5500]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/75">
                    Duration
                  </label>
                  <input
                    value={reelDuration}
                    onChange={(e) => setReelDuration(e.target.value)}
                    placeholder="0:58"
                    className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#FF5500]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-white/75">
                  Cover Image
                </label>
                <select
                  value={reelThumb}
                  onChange={(e) => setReelThumb(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#FF5500]"
                >
                  <option value="/images/ajirenike-portrait.jpg">
                    Ajirenike Portrait (Recommended)
                  </option>
                  <option value="/images/service-growth.jpg">
                    Growth System Dark Visual
                  </option>
                  <option value="/images/service-whatsapp.jpg">
                    WhatsApp AI Visual
                  </option>
                  <option value="/images/service-campaigns.jpg">
                    Campaigns Visual
                  </option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-white/75">
                  3-Line Key Takeaway (SEO &amp; Reader Summary)
                </label>
                <textarea
                  rows={3}
                  value={reelTakeaway}
                  onChange={(e) => setReelTakeaway(e.target.value)}
                  placeholder="Write the main lesson from this video in plain everyday English..."
                  className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#FF5500]"
                />
              </div>

              <button
                type="submit"
                disabled={savingReel}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-4 py-3 text-xs font-bold text-white hover:bg-[#E64C00] disabled:opacity-50"
              >
                <Plus className="h-4 w-4" />
                {savingReel ? "Publishing..." : "Publish Reel to Homepage"}
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {data.reels.map((reel) => (
                <div
                  key={reel.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-white/12 bg-[#111111] p-4"
                >
                  <div className="flex gap-3.5">
                    <img
                      src={reel.thumbnail}
                      alt={reel.title}
                      className="h-20 w-14 shrink-0 rounded-lg object-cover object-top"
                    />
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF8C52]">
                        {reel.category} · {reel.duration}
                      </span>
                      <h3 className="font-display mt-0.5 text-sm font-bold text-white">
                        {reel.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-white/60">
                        {reel.takeaway}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <a
                      href={reel.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-white/15 p-1.5 text-white/70 hover:border-white"
                      title="Open Instagram Reel"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => deleteRecord("reel", reel.id)}
                      className="rounded-lg border border-white/12 p-1.5 text-white/55 hover:border-red-500 hover:text-red-400"
                      title="Delete Reel"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: EMAIL CAMPAIGNS & AUTOMATED SEQUENCE */}
        {tab === "email" && (
          <div className="mt-7 space-y-8">
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Broadcast Composer */}
              <form
                onSubmit={handleSendBroadcast}
                className="space-y-4 rounded-2xl border border-white/12 bg-[#111111] p-6 lg:col-span-6"
              >
                <div className="flex items-center gap-2 text-[#FF5500]">
                  <Send className="h-5 w-5" />
                  <h2 className="font-display text-lg font-bold text-white">
                    Send Email Broadcast (via Brevo)
                  </h2>
                </div>
                <p className="text-xs text-white/60">
                  Pick a ready-made template on the right or write your own
                  update. Use{" "}
                  <code className="rounded bg-white/10 px-1 py-0.5 text-[#FF8C52]">
                    {"{{firstName}}"}
                  </code>{" "}
                  to personalize every email.
                </p>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/75">
                    Send To Audience
                  </label>
                  <select
                    value={emailAudience}
                    onChange={(e) =>
                      setEmailAudience(
                        e.target.value as typeof emailAudience
                      )
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#FF5500]"
                  >
                    <option value="test_self">
                      Send Test Email to Myself Only (bajirenike@gmail.com)
                    </option>
                    <option value="all">
                      All CRM Leads ({data.leads.length} contacts)
                    </option>
                    <option value="lead_magnet">
                      Free PDF Downloaders Only
                    </option>
                    <option value="qualified_application">
                      Qualified Applicants Only
                    </option>
                    <option value="nurture_lead">
                      Nurture Leads Only
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/75">
                    Email Subject Line *
                  </label>
                  <input
                    required
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                    placeholder="e.g. Why people ask 'how much?' in your DM and disappear"
                    className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#FF5500]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/75">
                    Message Body *
                  </label>
                  <textarea
                    required
                    rows={8}
                    value={emailBody}
                    onChange={(e) => setEmailBody(e.target.value)}
                    placeholder="Hey {{firstName}},&#10;&#10;Write your story or update here..."
                    className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-xs leading-relaxed text-white outline-none focus:border-[#FF5500]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-white/75">
                      Button Label (Optional)
                    </label>
                    <input
                      value={emailCtaLabel}
                      onChange={(e) => setEmailCtaLabel(e.target.value)}
                      placeholder="Watch on Instagram"
                      className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#FF5500]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-white/75">
                      Button Link (Optional)
                    </label>
                    <input
                      value={emailCtaUrl}
                      onChange={(e) => setEmailCtaUrl(e.target.value)}
                      placeholder="https://ajirenike.com/book"
                      className="w-full rounded-xl border border-white/15 bg-[#0A0A0A] px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#FF5500]"
                    />
                  </div>
                </div>

                {emailStatus && (
                  <p className="rounded-xl border border-[#FF5500]/30 bg-[#FF5500]/10 px-3.5 py-2.5 text-xs font-semibold text-[#FF8C52]">
                    {emailStatus}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sendingEmail}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-4 py-3 text-xs font-bold text-white hover:bg-[#E64C00] disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  {sendingEmail ? "Sending via Brevo..." : "Send Email Campaign"}
                </button>

                {data.campaigns.length > 0 && (
                  <div className="border-t border-white/10 pt-4">
                    <p className="text-xs font-bold text-white/75">
                      Recent Broadcasts Sent
                    </p>
                    <div className="mt-2 space-y-2">
                      {data.campaigns.slice(0, 5).map((cmp) => (
                        <div
                          key={cmp.id}
                          className="flex items-center justify-between rounded-lg bg-white/[0.03] px-3 py-2 text-[11px]"
                        >
                          <span className="truncate font-semibold text-white/85">
                            {cmp.subject}
                          </span>
                          <span className="shrink-0 text-[#FF8C52]">
                            {cmp.recipientCount} sent
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </form>

              {/* 8 Ready-To-Use Automated Sequence Templates */}
              <div className="space-y-3 lg:col-span-6">
                <div className="rounded-2xl border border-white/12 bg-[#111111] p-5">
                  <h2 className="font-display text-lg font-bold text-white">
                    Your 8-Email Welcome &amp; Monthly Sequence
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-white/60">
                    Tap <strong>Load into Composer</strong> to send any email
                    right now, or tap <strong>Copy</strong> to paste straight
                    into Brevo Automation so it sends automatically every month.
                  </p>
                </div>

                <div className="max-h-[680px] space-y-3 overflow-y-auto pr-1">
                  {EMAIL_SEQUENCE_TEMPLATES.map((tpl) => (
                    <div
                      key={tpl.id}
                      className="rounded-2xl border border-white/12 bg-[#111111] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md bg-[#FF5500]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FF8C52]">
                          {tpl.timing}
                        </span>
                        <span className="text-[11px] text-white/50">
                          {tpl.goal}
                        </span>
                      </div>
                      <h3 className="font-display mt-2 text-sm font-bold text-white">
                        {tpl.subject}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs text-white/60">
                        {tpl.body}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEmailSubject(tpl.subject);
                            setEmailBody(tpl.body);
                            setEmailCtaLabel(tpl.ctaLabel);
                            setEmailCtaUrl(tpl.ctaUrl);
                            setEmailStatus(
                              `Loaded "${tpl.timing}" into composer.`
                            );
                          }}
                          className="rounded-lg bg-[#FF5500] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#E64C00]"
                        >
                          Load into Composer
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(
                              `Subject: ${tpl.subject}\n\n${tpl.body}\n\nCTA: ${tpl.ctaLabel} -> ${tpl.ctaUrl}`
                            );
                            setCopiedTplId(tpl.id);
                            setTimeout(() => setCopiedTplId(null), 2000);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-[11px] font-bold text-white/80 hover:border-white"
                        >
                          <Copy className="h-3 w-3" />
                          {copiedTplId === tpl.id
                            ? "Copied!"
                            : "Copy for Brevo"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
