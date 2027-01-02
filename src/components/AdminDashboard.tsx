"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Flame,
  Instagram,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Menu,
  MessageCircle,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Send,
  Shield,
  ShoppingBag,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";
import type {
  AdminBooking,
  AdminLead,
  AdminOrder,
  CalendarBlocks,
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
  calendarBlocks: CalendarBlocks;
  analytics: {
    totalVisits: number;
    totalRevenueNGN: number;
    mobilePercent: number;
    topSources: { source: string; count: number }[];
    topPages: { path: string; count: number }[];
    recentActivity: {
      id: string;
      kind: "visit" | "click" | "scroll";
      label: string;
      path: string;
      source: string;
      device: "Mobile" | "Desktop";
      timestamp: string;
    }[];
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
  | "calendar"
  | "orders"
  | "products"
  | "reels"
  | "email";

const ADMIN_TIME_SLOTS = [
  "9:00 AM WAT",
  "9:30 AM WAT",
  "10:00 AM WAT",
  "10:30 AM WAT",
  "11:00 AM WAT",
  "11:30 AM WAT",
  "12:00 PM WAT",
  "12:30 PM WAT",
  "1:00 PM WAT",
  "1:30 PM WAT",
  "2:00 PM WAT",
  "2:30 PM WAT",
  "3:00 PM WAT",
  "3:30 PM WAT",
  "4:00 PM WAT",
  "4:30 PM WAT",
  "5:00 PM WAT",
  "5:30 PM WAT",
  "6:00 PM WAT",
];

function toIsoDateAdmin(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function AdminDashboard() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authedPass, setAuthedPass] = useState<string | null>(null);
  const [data, setData] = useState<AdminPayload | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [tab, setTab] = useState<TabKey>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [leadSearch, setLeadSearch] = useState("");

  // Course / PDF Studio State
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newSubtitle, setNewSubtitle] = useState("");
  const [newType, setNewType] = useState<ProductType>("video-course");
  const [newPriceNGN, setNewPriceNGN] = useState("35000");
  const [newPriceUSD, setNewPriceUSD] = useState("25");
  const [newPaystackUrl, setNewPaystackUrl] = useState("");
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
  >([
    {
      title: "Module 1: Foundation & Core System",
      videoUrl: "",
      duration: "15 mins",
      summary: "",
    },
  ]);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [uploadPdfMsg, setUploadPdfMsg] = useState("");
  const [savingProduct, setSavingProduct] = useState(false);

  // Instagram Reel Manager State
  const [reelTitle, setReelTitle] = useState("");
  const [reelCategory, setReelCategory] = useState("Paid Ads & Psychology");
  const [reelUrl, setReelUrl] = useState("");
  const [reelTakeaway, setReelTakeaway] = useState("");
  const [reelDuration, setReelDuration] = useState("Reel");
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

  // Calendar Availability Blocker State
  const [calMonth, setCalMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedCalDate, setSelectedCalDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return toIsoDateAdmin(d);
  });
  const [savingCalendar, setSavingCalendar] = useState(false);

  function showToast(msg: string) {
    setNotice(msg);
    setTimeout(() => setNotice(""), 4500);
  }

  async function fetchDashboard(pass: string, silent = false) {
    if (silent) setRefreshing(true);
    else setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin", {
        headers: { "x-admin-pass": pass },
        cache: "no-store",
      });
      if (!res.ok) {
        setError("Incorrect passcode. Please try again.");
        try {
          sessionStorage.removeItem("ajirenike_admin_pass");
        } catch {
          // ignore
        }
        return;
      }
      const json = (await res.json()) as AdminPayload;
      setData(json);
      setAuthedPass(pass);
      try {
        sessionStorage.setItem("ajirenike_admin_pass", pass);
      } catch {
        // ignore
      }
    } catch {
      setError("Could not reach server. Please try again.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    try {
      const savedPass = sessionStorage.getItem("ajirenike_admin_pass");
      if (savedPass) {
        void fetchDashboard(savedPass);
      }
    } catch {
      // ignore
    }
  }, []);

  function handleSignOut() {
    try {
      sessionStorage.removeItem("ajirenike_admin_pass");
    } catch {
      // ignore
    }
    setAuthedPass(null);
    setData(null);
    setPassword("");
  }

  function startEditProduct(prod: StoreProduct) {
    setEditingSlug(prod.slug);
    setNewType(prod.type);
    setNewTitle(prod.title);
    setNewSubtitle(prod.subtitle);
    setNewPriceNGN(String(prod.priceNGN));
    setNewPriceUSD(String(prod.priceUSD));
    setNewPaystackUrl(prod.paystackUrl || "");
    setNewDownloadUrl(prod.downloadUrl || "");
    setNewHighlightsText((prod.highlights || []).join("\n"));
    setNewWhoText((prod.whoItIsFor || []).join("\n"));
    setUploadPdfMsg("");
    if (prod.modules && prod.modules.length > 0) {
      setCourseModules(
        prod.modules.map((m) => ({
          title: m.title,
          videoUrl: m.videoUrl || "",
          duration: m.duration || "15 mins",
          summary: m.summary || "",
        }))
      );
    } else {
      setCourseModules([
        {
          title: "Module 1: Foundation & Core System",
          videoUrl: "",
          duration: "15 mins",
          summary: "",
        },
      ]);
    }
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function resetProductForm() {
    setEditingSlug(null);
    setNewTitle("");
    setNewSubtitle("");
    setNewPaystackUrl("");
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
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    await fetchDashboard(password);
  }

  function exportLeadsCsv() {
    if (!data) return;
    const rows = [
      ["Name", "Email", "WhatsApp", "Business", "Source", "Status", "Budget", "Date"],
      ...data.leads.map((l) => [
        l.fullName,
        l.email,
        l.whatsapp,
        l.businessName || "",
        l.source,
        l.status,
        l.budget || "",
        l.createdAt,
      ]),
    ];
    const csv = rows
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ajirenike-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Leads CSV exported.");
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
    showToast(
      entity === "order" && status === "Paid"
        ? "Payment approved & access email sent!"
        : `Status updated to ${status}.`
    );
    await fetchDashboard(authedPass, true);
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
      body: JSON.stringify({ entity: "product", id: slug, priceNGN, paystackUrl }),
    });
    showToast("Product updated live.");
    await fetchDashboard(authedPass, true);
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
        setUploadPdfMsg(`Uploaded "${json.fileName}" to Supabase Storage.`);
        showToast("PDF uploaded to Supabase Storage.");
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

      const isEdit = Boolean(editingSlug);
      await fetch("/api/admin", {
        method: isEdit ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-pass": authedPass,
        },
        body: JSON.stringify({
          ...(isEdit ? { entity: "product", id: editingSlug } : {}),
          title: newTitle.trim(),
          subtitle: newSubtitle.trim(),
          description: newSubtitle.trim(),
          type: newType,
          priceNGN: Number(newPriceNGN),
          priceUSD: Number(newPriceUSD),
          paystackUrl: newPaystackUrl.trim() || undefined,
          downloadUrl: newDownloadUrl.trim() || undefined,
          highlights,
          whoItIsFor,
          modules:
            newType === "video-course"
              ? courseModules.filter((m) => m.title.trim())
              : undefined,
        }),
      });
      resetProductForm();
      showToast(
        isEdit
          ? "Course / Playbook updated live!"
          : "Course / Playbook published live to ajirenike.com/store."
      );
      await fetchDashboard(authedPass, true);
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
      showToast("Instagram Reel published live on your Homepage.");
      await fetchDashboard(authedPass, true);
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
        const msg = `Sent to ${json.sentCount} recipient${json.sentCount === 1 ? "" : "s"} via Brevo!`;
        setEmailStatus(msg);
        showToast(msg);
        await fetchDashboard(authedPass, true);
      }
    } catch {
      setEmailStatus("Network error while sending campaign.");
    } finally {
      setSendingEmail(false);
    }
  }

  async function saveCalendarUpdate(nextBlocks: CalendarBlocks) {
    if (!authedPass || !data) return;
    setSavingCalendar(true);
    // Optimistic update so taps feel instant on phone
    setData({ ...data, calendarBlocks: nextBlocks });
    try {
      await fetch("/api/admin", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-pass": authedPass,
        },
        body: JSON.stringify({
          entity: "calendar",
          calendarBlocks: nextBlocks,
        }),
      });
      showToast("Calendar availability updated live on ajirenike.com/book.");
    } finally {
      setSavingCalendar(false);
    }
  }

  function toggleBlockWholeDay(iso: string) {
    if (!data) return;
    const current = data.calendarBlocks || { blockedDates: [], blockedSlots: {} };
    const exists = current.blockedDates.includes(iso);
    const blockedDates = exists
      ? current.blockedDates.filter((d) => d !== iso)
      : [...current.blockedDates, iso];
    void saveCalendarUpdate({ ...current, blockedDates });
  }

  function toggleBlockTimeSlot(iso: string, slot: string) {
    if (!data) return;
    const current = data.calendarBlocks || { blockedDates: [], blockedSlots: {} };
    const daySlots = current.blockedSlots[iso] || [];
    const exists = daySlots.includes(slot);
    const nextDaySlots = exists
      ? daySlots.filter((s) => s !== slot)
      : [...daySlots, slot];
    const blockedSlots = { ...current.blockedSlots };
    if (nextDaySlots.length > 0) blockedSlots[iso] = nextDaySlots;
    else delete blockedSlots[iso];
    void saveCalendarUpdate({ ...current, blockedSlots });
  }

  async function deleteRecord(
    entity: "lead" | "booking" | "product" | "reel",
    id: string
  ) {
    if (!authedPass) return;
    if (
      typeof window !== "undefined" &&
      !window.confirm("Remove this item permanently?")
    ) {
      return;
    }
    await fetch(`/api/admin?entity=${entity}&id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { "x-admin-pass": authedPass },
    });
    showToast("Item deleted.");
    await fetchDashboard(authedPass, true);
  }

  function buildWhatsAppLink(phone: string, name: string) {
    const clean = phone.replace(/[^\d]/g, "");
    const text = encodeURIComponent(
      `Hey ${name.split(" ")[0]}, this is Ajirenike following up on your submission.`
    );
    return `https://wa.me/${clean}?text=${text}`;
  }

  // ========================================================
  // LOGIN SCREEN (REVIA CRISP LIGHT EXECUTIVE CARD)
  // ========================================================
  if (!authedPass || !data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-5 text-slate-900">
        <div className="w-full max-w-[400px] space-y-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-900/[0.08]">
          <div className="space-y-2 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-sm">
              <Shield className="h-6 w-6 text-[#FF5500]" />
            </div>
            <h1 className="font-display text-xl font-black tracking-tight text-slate-950">
              <span className="text-[#FF5500]">●</span> ajirenike Admin
            </h1>
            <p className="text-xs text-slate-500">
              Owner control console for leads, traffic, courses, reels &amp; email.
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Admin Passcode
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your admin passcode"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-11 text-sm text-slate-950 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide passcode" : "Show passcode"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#FF5500] disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <span>Sign In to Console</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const pendingOrdersCount = data.orders.filter(
    (o) => o.status === "Pending Verification"
  ).length;

  const navItems: {
    id: TabKey;
    label: string;
    icon: React.ElementType;
    badge?: number;
  }[] = [
    { id: "overview", label: "Overview & Heatmap", icon: BarChart3 },
    { id: "leads", label: "Leads & CRM", icon: Users, badge: data.leads.length },
    {
      id: "bookings",
      label: "Strategy Calls",
      icon: Calendar,
      badge: data.bookings.length,
    },
    {
      id: "calendar",
      label: "Calendar & Blocks",
      icon: Clock,
      badge:
        (data.calendarBlocks?.blockedDates?.length || 0) +
        Object.keys(data.calendarBlocks?.blockedSlots || {}).length,
    },
    {
      id: "orders",
      label: "Orders & Transfers",
      icon: ShoppingBag,
      badge: pendingOrdersCount || data.orders.length,
    },
    {
      id: "products",
      label: "Courses & PDFs",
      icon: BookOpen,
      badge: data.products.length,
    },
    {
      id: "reels",
      label: "Instagram Reels",
      icon: Instagram,
      badge: data.reels.length,
    },
    { id: "email", label: "Email Campaigns", icon: Mail },
  ];

  const filteredLeads = data.leads.filter((l) => {
    const q = leadSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      l.fullName.toLowerCase().includes(q) ||
      l.email.toLowerCase().includes(q) ||
      (l.businessName || "").toLowerCase().includes(q) ||
      l.source.toLowerCase().includes(q)
    );
  });

  // ========================================================
  // MAIN EXECUTIVE CONSOLE (REVIA SIDEBAR + LIGHT WORKSPACE)
  // ========================================================
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* DESKTOP SIDEBAR */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
        <div className="flex items-center gap-3 border-b border-slate-100 p-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white">
            <Shield className="h-5 w-5 text-[#FF5500]" />
          </div>
          <div className="min-w-0">
            <div className="font-display truncate text-sm font-black text-slate-950">
              <span className="text-[#FF5500]">●</span> ajirenike
            </div>
            <div className="truncate text-[11px] text-slate-500">
              {data.databaseMode}
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all ${
                  active
                    ? "bg-[#FF5500] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                <span className="inline-flex items-center gap-2.5 truncate">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-orange-100 text-[#FF5500]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="space-y-1.5 border-t border-slate-100 p-3">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-100 px-3.5 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-200"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Open Live Site</span>
          </a>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* MOBILE DRAWER */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-[120] flex bg-slate-950/50 backdrop-blur-xs lg:hidden">
          <div className="flex h-full w-72 flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-950 text-white">
                  <Shield className="h-4 w-4 text-[#FF5500]" />
                </div>
                <span className="font-display text-sm font-black text-slate-950">
                  <span className="text-[#FF5500]">●</span> ajirenike
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="rounded-xl bg-slate-100 p-2 text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto p-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-3.5 py-3 text-xs font-bold ${
                      active
                        ? "bg-[#FF5500] text-white"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </span>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
                          active
                            ? "bg-white/20 text-white"
                            : "bg-orange-100 text-[#FF5500]"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
            <div className="space-y-2 border-t border-slate-200 p-3">
              <a
                href="/"
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-100 py-2.5 text-xs font-bold text-slate-800"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Open Live Site</span>
              </a>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-50 py-2.5 text-xs font-bold text-rose-700"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
          <div className="flex-1" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* MAIN WORKSPACE */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 py-3.5 backdrop-blur-md sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="rounded-xl border border-slate-200 bg-slate-100 p-2 text-slate-800 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display truncate text-base font-black text-slate-950 sm:text-lg">
                {navItems.find((n) => n.id === tab)?.label || "Overview"}
              </h1>
              <p className="hidden text-[11px] text-slate-500 sm:block">
                ajirenike.com — Owner Control Console
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => fetchDashboard(authedPass, true)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              type="button"
              onClick={exportLeadsCsv}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#FF5500]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </header>

        {/* Main Content Canvas */}
        <div className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-8">
          {notice && (
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-bold text-emerald-800 shadow-sm">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                {notice}
              </span>
              <button
                type="button"
                onClick={() => setNotice("")}
                className="text-[11px] text-emerald-700 hover:underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* ===================================================
              TAB 1: OVERVIEW & HEATMAP
             =================================================== */}
          {tab === "overview" && (
            <div className="space-y-6">
              {/* Top 4 KPI Cards */}
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md shadow-slate-900/[0.04]">
                  <span className="text-xs font-semibold text-slate-500">
                    Confirmed Revenue
                  </span>
                  <div className="font-display mt-1 text-2xl font-black text-emerald-700 sm:text-3xl">
                    ₦{(data.analytics.totalRevenueNGN || 0).toLocaleString()}
                  </div>
                  <p className="mt-1 text-[11px] font-semibold text-emerald-600">
                    {data.orders.length} orders · {data.bookings.length} calls
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md shadow-slate-900/[0.04]">
                  <span className="text-xs font-semibold text-slate-500">
                    Tracked Visits
                  </span>
                  <div className="font-display mt-1 text-2xl font-black text-slate-950 sm:text-3xl">
                    {data.analytics.totalVisits.toLocaleString()}
                  </div>
                  <p className="mt-1 text-[11px] font-semibold text-[#FF5500]">
                    {data.analytics.mobilePercent}% Mobile visitors
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md shadow-slate-900/[0.04]">
                  <span className="text-xs font-semibold text-slate-500">
                    CRM Leads
                  </span>
                  <div className="font-display mt-1 text-2xl font-black text-[#FF5500] sm:text-3xl">
                    {data.leads.length}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500">
                    {data.analytics.funnel.leadConversionRate}% conversion rate
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md shadow-slate-900/[0.04]">
                  <span className="text-xs font-semibold text-slate-500">
                    Total Clicks
                  </span>
                  <div className="font-display mt-1 text-2xl font-black text-slate-950 sm:text-3xl">
                    {data.analytics.heatmap.totalClicks}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500">
                    {data.analytics.heatmap.scroll90Percent}% reach bottom CTA
                  </p>
                </div>
              </div>

              {/* Sources & Top Pages */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/[0.04] lg:col-span-6">
                  <h2 className="text-sm font-black text-slate-950">
                    Where Visitors Are Coming From
                  </h2>
                  <div className="space-y-3">
                    {data.analytics.topSources.length === 0 ? (
                      <p className="text-xs text-slate-500">
                        Traffic sources will appear automatically as people visit
                        ajirenike.com.
                      </p>
                    ) : (
                      data.analytics.topSources.map((src) => {
                        const pct = Math.round(
                          (src.count / Math.max(data.analytics.totalVisits, 1)) *
                            100
                        );
                        return (
                          <div key={src.source}>
                            <div className="flex justify-between text-xs font-bold">
                              <span className="text-slate-800">{src.source}</span>
                              <span className="text-slate-500">
                                {src.count} visits ({pct}%)
                              </span>
                            </div>
                            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                              <div
                                className="h-full rounded-full bg-[#FF5500]"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/[0.04] lg:col-span-6">
                  <h2 className="text-sm font-black text-slate-950">
                    Most Visited Pages
                  </h2>
                  <div className="space-y-2.5">
                    {data.analytics.topPages.map((pg) => (
                      <div
                        key={pg.path}
                        className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-xs"
                      >
                        <span className="truncate font-mono text-slate-700">
                          {pg.path}
                        </span>
                        <span className="shrink-0 font-black text-[#FF5500]">
                          {pg.count} views
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Funnel & Click Heatmap */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/[0.04] lg:col-span-6">
                  <div>
                    <h2 className="text-sm font-black text-slate-950">
                      Conversion Funnel &amp; Scroll Depth
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      How visitors move from landing on your site to paying you.
                    </p>
                  </div>
                  <div className="space-y-3">
                    {[
                      {
                        label: "1. Website Visits",
                        val: data.analytics.funnel.visits,
                        pct: 100,
                        color: "bg-slate-800",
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
                        color: "bg-amber-500",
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
                        label: "4. Paid Clients & Buyers",
                        val: data.analytics.funnel.paid,
                        pct: Math.min(
                          100,
                          Math.round(
                            (data.analytics.funnel.paid /
                              Math.max(data.analytics.funnel.leads, 1)) *
                              100
                          )
                        ),
                        color: "bg-emerald-600",
                      },
                    ].map((step) => (
                      <div key={step.label}>
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-slate-700">{step.label}</span>
                          <span className="text-slate-950">{step.val}</span>
                        </div>
                        <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full ${step.color}`}
                            style={{
                              width: `${Math.max(step.val > 0 ? 6 : 0, step.pct)}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-[11px] font-semibold text-slate-500">
                        Scrolled Past 50%
                      </p>
                      <p className="font-display mt-0.5 text-xl font-black text-slate-950">
                        {data.analytics.heatmap.scroll50Percent}%
                      </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-[11px] font-semibold text-slate-500">
                        Reached Bottom (90%)
                      </p>
                      <p className="font-display mt-0.5 text-xl font-black text-[#FF5500]">
                        {data.analytics.heatmap.scroll90Percent}%
                      </p>
                    </div>
                  </div>
                </div>

                {/* Click Heatmap Grid */}
                <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/[0.04] lg:col-span-6">
                  <div>
                    <h2 className="flex items-center gap-2 text-sm font-black text-slate-950">
                      <Flame className="h-4 w-4 text-[#FF5500]" />
                      Click Heatmap ({data.analytics.heatmap.totalClicks} taps)
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Darker orange zones show where visitors tap most on your
                      pages.
                    </p>
                  </div>

                  {(() => {
                    const maxCell = Math.max(
                      1,
                      ...data.analytics.heatmap.heatGrid.flat()
                    );
                    const rowLabels = [
                      "Top / Hero",
                      "Upper Mid",
                      "Middle",
                      "Lower Mid",
                      "Bottom CTA",
                    ];
                    return (
                      <div className="space-y-2">
                        {data.analytics.heatmap.heatGrid.map((row, rIdx) => (
                          <div
                            key={rowLabels[rIdx]}
                            className="grid grid-cols-4 items-center gap-2"
                          >
                            <span className="text-[11px] font-bold text-slate-500">
                              {rowLabels[rIdx]}
                            </span>
                            {row.map((val, cIdx) => {
                              const intensity = val / maxCell;
                              const bg =
                                val === 0
                                  ? "#F8FAFC"
                                  : `rgba(255, 85, 0, ${0.15 + intensity * 0.8})`;
                              return (
                                <div
                                  key={cIdx}
                                  style={{ backgroundColor: bg }}
                                  className={`flex h-9 items-center justify-center rounded-xl border border-slate-200 text-xs font-black ${
                                    val > 0 && intensity > 0.45
                                      ? "text-white"
                                      : "text-slate-700"
                                  }`}
                                >
                                  {val}
                                </div>
                              );
                            })}
                          </div>
                        ))}
                        <div className="grid grid-cols-4 gap-2 pt-1 text-center text-[10px] font-semibold text-slate-400">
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

              {/* Most Clicked Buttons + Peak Hours */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/[0.04] lg:col-span-6">
                  <h2 className="text-sm font-black text-slate-950">
                    Most Clicked Buttons &amp; Links
                  </h2>
                  <div className="space-y-2">
                    {data.analytics.heatmap.topClickedButtons.length === 0 ? (
                      <p className="text-xs text-slate-500">
                        Button clicks will appear here as visitors interact with
                        ajirenike.com.
                      </p>
                    ) : (
                      data.analytics.heatmap.topClickedButtons.map((btn, i) => (
                        <div
                          key={`${btn.path}-${btn.label}-${i}`}
                          className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-bold text-slate-900">
                              {btn.label}
                            </p>
                            <p className="font-mono text-[10px] text-slate-400">
                              {btn.path}
                            </p>
                          </div>
                          <span className="shrink-0 font-black text-[#FF5500]">
                            {btn.count} clicks
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/[0.04] lg:col-span-6">
                  <div>
                    <h2 className="text-sm font-black text-slate-950">
                      Peak Visitor Hours (Nigeria WAT)
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Best hours of the day to post Reels and send broadcasts.
                    </p>
                  </div>
                  {(() => {
                    const maxHour = Math.max(
                      1,
                      ...data.analytics.heatmap.hourlyCounts
                    );
                    return (
                      <div className="flex h-36 items-end gap-1 pt-2">
                        {data.analytics.heatmap.hourlyCounts.map((cnt, hr) => {
                          const hPct = Math.round((cnt / maxHour) * 100);
                          return (
                            <div
                              key={hr}
                              className="flex h-full flex-1 flex-col items-center justify-end"
                              title={`${hr}:00 WAT — ${cnt} visits`}
                            >
                              <div
                                className="w-full rounded-t-md bg-[#FF5500] transition-all hover:bg-slate-950"
                                style={{
                                  height: `${Math.max(cnt > 0 ? 12 : 4, hPct)}%`,
                                }}
                              />
                              {hr % 4 === 0 && (
                                <span className="mt-1.5 text-[9px] font-bold text-slate-400">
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

              {/* LIVE RECENT ACTIVITY FEED */}
              <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/[0.04]">
                <h2 className="flex items-center gap-2 text-sm font-black text-slate-950">
                  <Activity className="h-4 w-4 text-[#FF5500]" />
                  Live Recent Site Activity
                </h2>
                <div className="divide-y divide-slate-100">
                  {(data.analytics.recentActivity || []).length === 0 ? (
                    <p className="py-3 text-xs text-slate-500">
                      Recent visits, scroll milestones, and button clicks will
                      stream here automatically.
                    </p>
                  ) : (
                    data.analytics.recentActivity.map((ev) => (
                      <div
                        key={ev.id}
                        className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs"
                      >
                        <span className="font-semibold text-slate-800">
                          {ev.label}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {ev.source} · {ev.device} ·{" "}
                          {new Date(ev.timestamp).toLocaleTimeString("en-NG", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ===================================================
              TAB 2: LEADS & CRM
             =================================================== */}
          {tab === "leads" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative w-full max-w-sm">
                  <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    value={leadSearch}
                    onChange={(e) => setLeadSearch(e.target.value)}
                    placeholder="Search leads by name, email, business..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-xs text-slate-900 focus:border-[#FF5500] focus:outline-none"
                  />
                </div>
                <span className="text-xs font-bold text-slate-500">
                  Showing {filteredLeads.length} of {data.leads.length} leads
                </span>
              </div>

              {filteredLeads.length === 0 ? (
                <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-xs text-slate-500">
                  No leads found yet. Every PDF download, course signup, and
                  booking application lands here automatically.
                </div>
              ) : (
                filteredLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-base font-black text-slate-950">
                            {lead.fullName}
                          </h3>
                          {lead.businessName && (
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                              {lead.businessName}
                            </span>
                          )}
                          <span className="rounded-md bg-orange-50 px-2 py-0.5 text-[11px] font-bold text-[#FF5500]">
                            {lead.source}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                          {lead.email} · {lead.whatsapp}
                          {lead.budget ? ` · Budget: ${lead.budget}` : ""}
                        </p>
                        {lead.notes && (
                          <p className="mt-2 text-xs text-slate-700">
                            {lead.notes}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={lead.status}
                          onChange={(e) =>
                            updateStatus("lead", lead.id, e.target.value)
                          }
                          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 focus:border-[#FF5500] focus:outline-none"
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
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>

                        <button
                          type="button"
                          onClick={() => deleteRecord("lead", lead.id)}
                          className="rounded-xl border border-slate-200 p-1.5 text-slate-400 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
                          title="Delete lead"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ===================================================
              TAB 3: STRATEGY BOOKINGS
             =================================================== */}
          {tab === "bookings" && (
            <div className="space-y-4">
              {data.bookings.length === 0 ? (
                <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-xs text-slate-500">
                  No 90-Day Strategy Session bookings yet.
                </div>
              ) : (
                data.bookings.map((bk) => (
                  <div
                    key={bk.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-base font-black text-slate-950">
                            {bk.clientName}
                          </h3>
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                            {bk.businessName}
                          </span>
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                            {bk.amount} · {bk.paymentStatus}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                          {bk.service} · {bk.date} at {bk.time}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {bk.email} · {bk.whatsapp}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={bk.status}
                          onChange={(e) =>
                            updateStatus("booking", bk.id, e.target.value)
                          }
                          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800"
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
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => deleteRecord("booking", bk.id)}
                          className="rounded-xl border border-slate-200 p-1.5 text-slate-400 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ===================================================
              TAB 3B: CALENDAR & AVAILABILITY BLOCKER
             =================================================== */}
          {tab === "calendar" && (
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Left: Interactive Month Calendar */}
              <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/[0.04] lg:col-span-6">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-black text-slate-950">
                      {calMonth.toLocaleDateString("en-US", {
                        month: "long",
                        year: "numeric",
                      })}
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      Tap any date to block the whole day or cross out specific
                      hours.
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setCalMonth(
                          new Date(
                            calMonth.getFullYear(),
                            calMonth.getMonth() - 1,
                            1
                          )
                        )
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#FF5500]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setCalMonth(
                          new Date(
                            calMonth.getFullYear(),
                            calMonth.getMonth() + 1,
                            1
                          )
                        )
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#FF5500]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {(() => {
                  const year = calMonth.getFullYear();
                  const month = calMonth.getMonth();
                  const firstDay = new Date(year, month, 1).getDay();
                  const daysCount = new Date(year, month + 1, 0).getDate();
                  const cells: Array<{ iso: string; day: number } | null> = [];
                  for (let i = 0; i < firstDay; i++) cells.push(null);
                  for (let d = 1; d <= daysCount; d++) {
                    cells.push({
                      iso: toIsoDateAdmin(new Date(year, month, d)),
                      day: d,
                    });
                  }
                  const blockedDates = data.calendarBlocks?.blockedDates || [];
                  const blockedSlots = data.calendarBlocks?.blockedSlots || {};

                  return (
                    <>
                      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400">
                        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                          (d) => (
                            <span key={d} className="py-1">
                              {d}
                            </span>
                          )
                        )}
                      </div>
                      <div className="grid grid-cols-7 gap-1.5">
                        {cells.map((cell, idx) => {
                          if (!cell) return <div key={`e-${idx}`} />;
                          const isSelected = cell.iso === selectedCalDate;
                          const isWholeBlocked = blockedDates.includes(cell.iso);
                          const hasPartialBlocks =
                            (blockedSlots[cell.iso]?.length || 0) > 0;
                          return (
                            <button
                              key={cell.iso}
                              type="button"
                              onClick={() => setSelectedCalDate(cell.iso)}
                              className={`relative flex h-10 flex-col items-center justify-center rounded-xl border text-xs font-bold transition-all ${
                                isSelected
                                  ? "border-[#FF5500] bg-[#FF5500] text-white shadow-sm"
                                  : isWholeBlocked
                                    ? "border-rose-200 bg-rose-50 text-rose-500 line-through"
                                    : hasPartialBlocks
                                      ? "border-amber-200 bg-amber-50 text-amber-800"
                                      : "border-slate-200 bg-slate-50 text-slate-800 hover:border-[#FF5500]"
                              }`}
                            >
                              <span>{cell.day}</span>
                              {hasPartialBlocks && !isWholeBlocked && (
                                <span
                                  className={`mt-0.5 h-1 w-1 rounded-full ${
                                    isSelected ? "bg-white" : "bg-[#FF5500]"
                                  }`}
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  );
                })()}

                <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    Whole Day Blocked
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    Some Times Booked/Blocked
                  </span>
                </div>
              </div>

              {/* Right: Selected Day Controls + Individual Time Slots */}
              <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/[0.04] lg:col-span-6">
                {(() => {
                  const isWholeBlocked = (
                    data.calendarBlocks?.blockedDates || []
                  ).includes(selectedCalDate);
                  const dayBlockedSlots =
                    data.calendarBlocks?.blockedSlots?.[selectedCalDate] || [];
                  const readableDay = new Date(
                    `${selectedCalDate}T12:00:00`
                  ).toLocaleDateString("en-GB", {
                    weekday: "long",
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  });

                  return (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF5500]">
                            Selected Date
                          </p>
                          <h3 className="font-display text-base font-black text-slate-950">
                            {readableDay}
                          </h3>
                        </div>

                        <button
                          type="button"
                          disabled={savingCalendar}
                          onClick={() => toggleBlockWholeDay(selectedCalDate)}
                          className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                            isWholeBlocked
                              ? "bg-emerald-600 text-white hover:bg-emerald-700"
                              : "bg-rose-600 text-white hover:bg-rose-700"
                          }`}
                        >
                          {isWholeBlocked
                            ? "Unblock Whole Day"
                            : "Block Whole Day"}
                        </button>
                      </div>

                      <p className="text-xs text-slate-500">
                        Tap any time below to cross it out as{" "}
                        <strong>Booked / Unavailable</strong> on your public
                        booking page.
                      </p>

                      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                        {ADMIN_TIME_SLOTS.map((slot) => {
                          const blocked =
                            isWholeBlocked || dayBlockedSlots.includes(slot);
                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={isWholeBlocked || savingCalendar}
                              onClick={() =>
                                toggleBlockTimeSlot(selectedCalDate, slot)
                              }
                              className={`rounded-xl border px-2 py-2.5 text-xs font-bold transition-all ${
                                blocked
                                  ? "border-rose-200 bg-rose-50 text-rose-500 line-through"
                                  : "border-slate-200 bg-slate-50 text-slate-800 hover:border-[#FF5500] hover:bg-white"
                              }`}
                            >
                              {slot.replace(" WAT", "")}
                            </button>
                          );
                        })}
                      </div>

                      <p className="text-[11px] text-slate-400">
                        Crossed-out times appear as &quot;Booked&quot; on
                        ajirenike.com/book and cannot be picked by visitors.
                      </p>
                    </>
                  );
                })()}
              </div>
            </div>
          )}

          {/* ===================================================
              TAB 4: ORDERS & BANK TRANSFERS
             =================================================== */}
          {tab === "orders" && (
            <div className="space-y-4">
              {data.orders.length === 0 ? (
                <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-xs text-slate-500">
                  No course or PDF orders yet.
                </div>
              ) : (
                data.orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base font-black text-slate-950">
                          {ord.buyerName}
                        </h3>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                            ord.status === "Paid"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {ord.status}
                        </span>
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                          {ord.paymentMethod}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-slate-700">
                        {ord.productTitle} · {ord.amount}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {ord.email} · {ord.whatsapp}
                        {ord.transferRef ? ` · Ref: ${ord.transferRef}` : ""}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {ord.status !== "Paid" && (
                        <button
                          type="button"
                          onClick={() => updateStatus("order", ord.id, "Paid")}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF5500] px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-950"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Approve &amp; Email Access
                        </button>
                      )}
                      <a
                        href={buildWhatsAppLink(ord.whatsapp, ord.buyerName)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ===================================================
              TAB 5: COURSES & PDFs STUDIO
             =================================================== */}
          {tab === "products" && (
            <div className="grid gap-6 lg:grid-cols-12">
              <form
                onSubmit={handleCreateProduct}
                className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/[0.04] lg:col-span-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-50 text-[#FF5500]">
                      {editingSlug ? (
                        <Pencil className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </div>
                    <h2 className="text-sm font-black text-slate-950">
                      {editingSlug
                        ? "Edit Course / PDF"
                        : "Upload New Course or PDF"}
                    </h2>
                  </div>
                  {editingSlug && (
                    <button
                      type="button"
                      onClick={resetProductForm}
                      className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-200"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {(["video-course", "pdf-playbook"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setNewType(t)}
                      className={`rounded-xl border py-2 text-xs font-bold transition-all ${
                        newType === t
                          ? "border-[#FF5500] bg-[#FF5500] text-white"
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {t === "video-course" ? "Video Course" : "PDF Playbook"}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Title
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. WhatsApp Sales Mastery"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Short Description
                  </label>
                  <textarea
                    rows={2}
                    value={newSubtitle}
                    onChange={(e) => setNewSubtitle(e.target.value)}
                    placeholder="What problem does this solve for buyers?"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Price (₦ NGN — 0 for Free)
                    </label>
                    <input
                      type="number"
                      required
                      value={newPriceNGN}
                      onChange={(e) => setNewPriceNGN(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Price ($ USD)
                    </label>
                    <input
                      type="number"
                      required
                      value={newPriceUSD}
                      onChange={(e) => setNewPriceUSD(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {newType === "video-course" && (
                  <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-black text-slate-800">
                        Modules (YouTube Unlisted / Drive / MP4)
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
                        className="rounded-lg bg-orange-100 px-2.5 py-1 text-[11px] font-bold text-[#FF5500] hover:bg-[#FF5500] hover:text-white"
                      >
                        + Add Module
                      </button>
                    </div>

                    {courseModules.map((mod, idx) => (
                      <div
                        key={idx}
                        className="space-y-2 rounded-xl border border-slate-200 bg-white p-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-black text-slate-700">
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
                              className="text-[11px] font-bold text-rose-600 hover:underline"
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
                          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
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
                            className="col-span-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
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
                            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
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
                          placeholder="1-line summary of this module"
                          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
                  <label className="block text-xs font-black text-slate-800">
                    Upload PDF Directly (up to 4.5MB) or Paste Link
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-950 px-3 py-2 text-xs font-bold text-white hover:bg-[#FF5500]">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingPdf ? "Uploading..." : "Choose PDF File"}
                      <input
                        type="file"
                        accept=".pdf,application/pdf"
                        onChange={handlePdfUpload}
                        disabled={uploadingPdf}
                        className="hidden"
                      />
                    </label>
                  </div>
                  {uploadPdfMsg && (
                    <p className="text-[11px] font-bold text-emerald-700">
                      {uploadPdfMsg}
                    </p>
                  )}
                  <input
                    type="text"
                    value={newDownloadUrl}
                    onChange={(e) => setNewDownloadUrl(e.target.value)}
                    placeholder="Or paste Google Drive / PDF link here"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-900 focus:border-[#FF5500] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    What Buyers Will Learn (1 point per line)
                  </label>
                  <textarea
                    rows={3}
                    value={newHighlightsText}
                    onChange={(e) => setNewHighlightsText(e.target.value)}
                    placeholder="How to write offers people buy immediately&#10;How to fix 'how much?' DMs"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Who This Is For (1 point per line — optional)
                  </label>
                  <textarea
                    rows={2}
                    value={newWhoText}
                    onChange={(e) => setNewWhoText(e.target.value)}
                    placeholder="Founders tired of inconsistent sales"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={savingProduct}
                  className="w-full rounded-xl bg-[#FF5500] px-5 py-3 text-xs font-bold text-white shadow-sm hover:bg-slate-950 disabled:opacity-50"
                >
                  {savingProduct
                    ? "Saving..."
                    : editingSlug
                      ? "Save Changes Live"
                      : "Publish to Store"}
                </button>
              </form>

              <div className="space-y-3 lg:col-span-7">
                {data.products.map((prod) => (
                  <div
                    key={prod.slug}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <span className="rounded-md bg-orange-50 px-2 py-0.5 text-[10px] font-black uppercase text-[#FF5500]">
                          {prod.type === "video-course"
                            ? "Video Course"
                            : "PDF Playbook"}
                        </span>
                        <h3 className="font-display mt-2 text-base font-black text-slate-950">
                          {prod.title}
                        </h3>
                        <p className="mt-1 text-xs font-bold text-slate-600">
                          {prod.priceNGN === 0
                            ? "Free (Lead-Gated)"
                            : `₦${prod.priceNGN.toLocaleString()} / $${prod.priceUSD}`}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => startEditProduct(prod)}
                          className="inline-flex items-center gap-1 rounded-xl bg-slate-950 px-3 py-1.5 text-xs font-bold text-white hover:bg-[#FF5500]"
                        >
                          <Pencil className="h-3 w-3" />
                          Edit / Add Videos
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const p = window.prompt(
                              "Enter new NGN price (0 for Free):",
                              String(prod.priceNGN)
                            );
                            if (p !== null && !Number.isNaN(Number(p))) {
                              updateProductPrice(
                                prod.slug,
                                Number(p),
                                prod.paystackUrl
                              );
                            }
                          }}
                          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 hover:border-[#FF5500]"
                        >
                          Price
                        </button>

                        <Link
                          href={`/store/${prod.slug}`}
                          target="_blank"
                          className="rounded-xl border border-slate-200 p-1.5 text-slate-500 hover:border-slate-900 hover:text-slate-950"
                          title="Open live page"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Link>

                        <button
                          type="button"
                          onClick={() => deleteRecord("product", prod.slug)}
                          className="rounded-xl border border-slate-200 p-1.5 text-slate-400 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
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

          {/* ===================================================
              TAB 6: INSTAGRAM REELS MANAGER
             =================================================== */}
          {tab === "reels" && (
            <div className="grid gap-6 lg:grid-cols-12">
              <form
                onSubmit={handleCreateReel}
                className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/[0.04] lg:col-span-5"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-50 text-[#FF5500]">
                    <Instagram className="h-4 w-4" />
                  </div>
                  <h2 className="text-sm font-black text-slate-950">
                    Publish Instagram Reel
                  </h2>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Searchable Video Title *
                  </label>
                  <input
                    required
                    value={reelTitle}
                    onChange={(e) => setReelTitle(e.target.value)}
                    placeholder="e.g. Why your Instagram ads only bring 'how much?' DMs"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Instagram Reel URL *
                  </label>
                  <input
                    required
                    value={reelUrl}
                    onChange={(e) => setReelUrl(e.target.value)}
                    placeholder="https://www.instagram.com/reel/..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Topic Tag
                    </label>
                    <input
                      value={reelCategory}
                      onChange={(e) => setReelCategory(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Cover Image
                    </label>
                    <select
                      value={reelThumb}
                      onChange={(e) => setReelThumb(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                    >
                      <option value="/images/ajirenike-portrait.jpg">
                        Ajirenike Portrait
                      </option>
                      <option value="/images/service-growth.jpg">
                        Growth Visual
                      </option>
                      <option value="/images/service-whatsapp.jpg">
                        WhatsApp Visual
                      </option>
                      <option value="/images/service-campaigns.jpg">
                        Campaigns Visual
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    3-Line Key Takeaway (SEO Summary)
                  </label>
                  <textarea
                    rows={3}
                    value={reelTakeaway}
                    onChange={(e) => setReelTakeaway(e.target.value)}
                    placeholder="Write the main lesson from this Reel..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={savingReel}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-4 py-3 text-xs font-bold text-white hover:bg-slate-950 disabled:opacity-50"
                >
                  <Plus className="h-4 w-4" />
                  {savingReel ? "Publishing..." : "Publish Reel to Homepage"}
                </button>
              </form>

              <div className="space-y-3 lg:col-span-7">
                {data.reels.map((reel) => (
                  <div
                    key={reel.id}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div className="flex gap-3.5">
                      <img
                        src={reel.thumbnail}
                        alt={reel.title}
                        className="h-20 w-14 shrink-0 rounded-xl object-cover object-top"
                      />
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-[#FF5500]">
                          {reel.category}
                        </span>
                        <h3 className="font-display mt-0.5 text-sm font-black text-slate-950">
                          {reel.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                          {reel.takeaway}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <a
                        href={reel.instagramUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl border border-slate-200 p-1.5 text-slate-500 hover:border-slate-900 hover:text-slate-950"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => deleteRecord("reel", reel.id)}
                        className="rounded-xl border border-slate-200 p-1.5 text-slate-400 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ===================================================
              TAB 7: EMAIL CAMPAIGNS & AUTOMATED SEQUENCES
             =================================================== */}
          {tab === "email" && (
            <div className="grid gap-6 lg:grid-cols-12">
              <form
                onSubmit={handleSendBroadcast}
                className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/[0.04] lg:col-span-6"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-50 text-[#FF5500]">
                    <Send className="h-4 w-4" />
                  </div>
                  <h2 className="text-sm font-black text-slate-950">
                    Send Email Broadcast (Brevo)
                  </h2>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Audience
                  </label>
                  <select
                    value={emailAudience}
                    onChange={(e) =>
                      setEmailAudience(e.target.value as typeof emailAudience)
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  >
                    <option value="test_self">
                      Test Email to Myself (bajirenike@gmail.com)
                    </option>
                    <option value="all">
                      All CRM Leads ({data.leads.length} contacts)
                    </option>
                    <option value="lead_magnet">Free PDF Downloaders</option>
                    <option value="qualified_application">
                      Qualified Applicants
                    </option>
                    <option value="nurture_lead">Nurture Leads</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Subject Line *
                  </label>
                  <input
                    required
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                    placeholder="Subject line..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Message Body * (use {"{{firstName}}"})
                  </label>
                  <textarea
                    required
                    rows={8}
                    value={emailBody}
                    onChange={(e) => setEmailBody(e.target.value)}
                    placeholder="Hey {{firstName}},..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <input
                    value={emailCtaLabel}
                    onChange={(e) => setEmailCtaLabel(e.target.value)}
                    placeholder="Button text (optional)"
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  />
                  <input
                    value={emailCtaUrl}
                    onChange={(e) => setEmailCtaUrl(e.target.value)}
                    placeholder="Button link (optional)"
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 focus:border-[#FF5500] focus:bg-white focus:outline-none"
                  />
                </div>

                {emailStatus && (
                  <p className="rounded-xl border border-orange-200 bg-orange-50 px-3.5 py-2.5 text-xs font-bold text-[#FF5500]">
                    {emailStatus}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sendingEmail}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5500] px-4 py-3 text-xs font-bold text-white hover:bg-slate-950 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  {sendingEmail ? "Sending via Brevo..." : "Send Email Campaign"}
                </button>
              </form>

              <div className="space-y-3 lg:col-span-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h2 className="text-sm font-black text-slate-950">
                    8-Email Welcome &amp; Monthly Sequence
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Load any email into the composer to send now, or copy it
                    straight into Brevo Automation.
                  </p>
                </div>

                <div className="max-h-[650px] space-y-3 overflow-y-auto pr-1">
                  {EMAIL_SEQUENCE_TEMPLATES.map((tpl) => (
                    <div
                      key={tpl.id}
                      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md bg-orange-50 px-2 py-0.5 text-[10px] font-black uppercase text-[#FF5500]">
                          {tpl.timing}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-400">
                          {tpl.goal}
                        </span>
                      </div>
                      <h3 className="font-display mt-2 text-sm font-black text-slate-950">
                        {tpl.subject}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-600">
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
                            showToast(`Loaded "${tpl.timing}" into composer.`);
                          }}
                          className="rounded-xl bg-[#FF5500] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-slate-950"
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
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-bold text-slate-700 hover:border-slate-900"
                        >
                          <Copy className="h-3 w-3" />
                          {copiedTplId === tpl.id ? "Copied!" : "Copy for Brevo"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
