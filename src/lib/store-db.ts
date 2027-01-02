// Permanent Supabase Postgres REST backend store for /admin Command Center.
// Automatically uses Supabase when SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY are set,
// with graceful fallback to in-memory data if tables are not yet initialized.

import { STORE_PRODUCTS, type StoreProduct } from "./products";
import { DEFAULT_INSTAGRAM_REELS, type InstagramReel } from "./reels";

export interface EmailCampaignLog {
  id: string;
  subject: string;
  audience: string;
  recipientCount: number;
  sentAt: string;
}

export interface CalendarBlocks {
  blockedDates: string[]; // ISO dates e.g. ["2027-01-05"]
  blockedSlots: Record<string, string[]>; // e.g. { "2027-01-06": ["10:00 AM WAT", "2:00 PM WAT"] }
}

export interface AdminLead {
  id: string;
  fullName: string;
  email: string;
  whatsapp: string;
  businessName?: string;
  type: "lead_magnet" | "qualified_application" | "nurture_lead" | "paid_buyer";
  status: "New" | "Qualified" | "Contacted" | "Paid" | "Archived";
  source: string;
  budget?: string;
  serviceInterest?: string;
  notes?: string;
  createdAt: string;
}

export interface AdminBooking {
  id: string;
  clientName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  service: string;
  date: string;
  time: string;
  amount: string;
  paymentStatus: "Paid" | "Pending";
  status: "Confirmed" | "Completed" | "Rescheduled" | "Cancelled";
  notes?: string;
}

export interface AdminOrder {
  id: string;
  buyerName: string;
  email: string;
  whatsapp: string;
  productSlug: string;
  productTitle: string;
  productType: "video-course" | "pdf-playbook";
  amount: string;
  paymentMethod: "Paystack / Card" | "Bank Transfer";
  transferRef?: string;
  status: "Paid" | "Pending Verification";
  createdAt: string;
}

export interface TrafficEvent {
  path: string;
  source: string;
  device: "Mobile" | "Desktop";
  timestamp: string;
}

interface InMemoryDB {
  leads: AdminLead[];
  bookings: AdminBooking[];
  orders: AdminOrder[];
  products: StoreProduct[];
  reels: InstagramReel[];
  campaigns: EmailCampaignLog[];
  calendarBlocks: CalendarBlocks;
  traffic: TrafficEvent[];
}

const globalForDb = globalThis as unknown as { __ajirenikeDb?: InMemoryDB };

function getSupabaseConfig() {
  const rawUrl = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!rawUrl || !key) return null;
  const baseUrl = rawUrl.replace(/\/rest\/v1\/?$/, "").replace(/\/$/, "");
  return { baseUrl, key };
}

export function isSupabaseConfigured(): boolean {
  return Boolean(getSupabaseConfig());
}

async function sbRequest(
  path: string,
  options: RequestInit = {}
): Promise<Response | null> {
  const cfg = getSupabaseConfig();
  if (!cfg) return null;
  try {
    const res = await fetch(`${cfg.baseUrl}/rest/v1/${path}`, {
      ...options,
      headers: {
        apikey: cfg.key,
        Authorization: `Bearer ${cfg.key}`,
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      cache: "no-store",
    });
    return res;
  } catch {
    return null;
  }
}

function createSeedDb(): InMemoryDB {
  return {
    products: STORE_PRODUCTS.map((p) => ({ ...p })),
    reels: DEFAULT_INSTAGRAM_REELS.map((r) => ({ ...r })),
    campaigns: [],
    calendarBlocks: { blockedDates: [], blockedSlots: {} },
    leads: [],
    bookings: [],
    orders: [],
    traffic: [],
  };
}

export function getAdminDb(): InMemoryDB {
  if (!globalForDb.__ajirenikeDb) {
    globalForDb.__ajirenikeDb = createSeedDb();
  }
  return globalForDb.__ajirenikeDb;
}

// ==========================================
// LIVE READS (Supabase-first, fallback local)
// ==========================================
export async function fetchAllLeads(): Promise<AdminLead[]> {
  const res = await sbRequest("leads?select=*&order=created_at.desc&limit=200");
  if (res && res.ok) {
    const rows = (await res.json()) as Array<Record<string, string>>;
    return rows.map((r) => ({
      id: r.id,
      fullName: r.full_name,
      email: r.email,
      whatsapp: r.whatsapp,
      businessName: r.business_name || undefined,
      type: (r.type as AdminLead["type"]) || "lead_magnet",
      status: (r.status as AdminLead["status"]) || "New",
      source: r.source || "Website",
      budget: r.budget || undefined,
      serviceInterest: r.service_interest || undefined,
      notes: r.notes || undefined,
      createdAt: r.created_at,
    }));
  }
  return getAdminDb().leads;
}

export async function fetchAllBookings(): Promise<AdminBooking[]> {
  const res = await sbRequest("bookings?select=*&order=created_at.desc&limit=100");
  if (res && res.ok) {
    const rows = (await res.json()) as Array<Record<string, string>>;
    return rows.map((r) => ({
      id: r.id,
      clientName: r.client_name,
      businessName: r.business_name,
      email: r.email,
      whatsapp: r.whatsapp,
      service: r.service,
      date: r.date,
      time: r.time,
      amount: r.amount,
      paymentStatus: (r.payment_status as AdminBooking["paymentStatus"]) || "Pending",
      status: (r.status as AdminBooking["status"]) || "Confirmed",
      notes: r.notes || undefined,
    }));
  }
  return getAdminDb().bookings;
}

export async function fetchAllOrders(): Promise<AdminOrder[]> {
  const res = await sbRequest("orders?select=*&order=created_at.desc&limit=200");
  if (res && res.ok) {
    const rows = (await res.json()) as Array<Record<string, string>>;
    return rows.map((r) => ({
      id: r.id,
      buyerName: r.buyer_name,
      email: r.email,
      whatsapp: r.whatsapp,
      productSlug: r.product_slug,
      productTitle: r.product_title,
      productType: (r.product_type as AdminOrder["productType"]) || "pdf-playbook",
      amount: r.amount,
      paymentMethod:
        (r.payment_method as AdminOrder["paymentMethod"]) || "Bank Transfer",
      transferRef: r.transfer_ref || undefined,
      status: (r.status as AdminOrder["status"]) || "Paid",
      createdAt: r.created_at,
    }));
  }
  return getAdminDb().orders;
}

export async function fetchAllTraffic(): Promise<TrafficEvent[]> {
  const res = await sbRequest("traffic?select=*&order=timestamp.desc&limit=1000");
  if (res && res.ok) {
    const rows = (await res.json()) as Array<Record<string, string>>;
    return rows.map((r) => ({
      path: r.path,
      source: r.source,
      device: r.device === "Desktop" ? "Desktop" : "Mobile",
      timestamp: r.timestamp,
    }));
  }
  return getAdminDb().traffic;
}

export async function fetchAllProducts(): Promise<StoreProduct[]> {
  const res = await sbRequest("products?select=slug,data&order=updated_at.desc");
  if (res && res.ok) {
    const rows = (await res.json()) as Array<{ slug: string; data: StoreProduct }>;
    const realProducts = rows
      .filter((r) => !r.slug.startsWith("__"))
      .map((r) => r.data);
    if (realProducts.length > 0) {
      return realProducts;
    }
  }
  return getAdminDb().products;
}

export async function fetchAllReels(): Promise<InstagramReel[]> {
  const res = await sbRequest("products?select=slug,data&order=updated_at.desc");
  if (res && res.ok) {
    const rows = (await res.json()) as Array<{
      slug: string;
      data: InstagramReel;
    }>;
    const savedReels = rows
      .filter((r) => r.slug.startsWith("__reel__"))
      .map((r) => r.data);
    if (savedReels.length > 0) {
      return savedReels;
    }
  }
  return getAdminDb().reels;
}

export async function saveReelToDb(reel: InstagramReel) {
  const db = getAdminDb();
  const idx = db.reels.findIndex((r) => r.id === reel.id);
  if (idx >= 0) db.reels[idx] = reel;
  else db.reels.unshift(reel);

  await sbRequest("products", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({
      slug: `__reel__${reel.id}`,
      data: reel,
      updated_at: new Date().toISOString(),
    }),
  });
}

export async function deleteReelFromDb(id: string) {
  const db = getAdminDb();
  db.reels = db.reels.filter((r) => r.id !== id);
  await sbRequest(`products?slug=eq.${encodeURIComponent(`__reel__${id}`)}`, {
    method: "DELETE",
  });
}

export async function fetchAllCampaigns(): Promise<EmailCampaignLog[]> {
  const res = await sbRequest("products?select=slug,data&order=updated_at.desc");
  if (res && res.ok) {
    const rows = (await res.json()) as Array<{
      slug: string;
      data: EmailCampaignLog;
    }>;
    return rows
      .filter((r) => r.slug.startsWith("__campaign__"))
      .map((r) => r.data);
  }
  return getAdminDb().campaigns;
}

export async function saveCampaignToDb(log: EmailCampaignLog) {
  getAdminDb().campaigns.unshift(log);
  await sbRequest("products", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({
      slug: `__campaign__${log.id}`,
      data: log,
      updated_at: new Date().toISOString(),
    }),
  });
}

export async function fetchCalendarBlocks(): Promise<CalendarBlocks> {
  const res = await sbRequest(
    "products?select=data&slug=eq.__calendar_blocks__&limit=1"
  );
  if (res && res.ok) {
    const rows = (await res.json()) as Array<{ data: CalendarBlocks }>;
    if (rows[0]?.data) {
      return {
        blockedDates: Array.isArray(rows[0].data.blockedDates)
          ? rows[0].data.blockedDates
          : [],
        blockedSlots:
          rows[0].data.blockedSlots &&
          typeof rows[0].data.blockedSlots === "object"
            ? rows[0].data.blockedSlots
            : {},
      };
    }
  }
  return getAdminDb().calendarBlocks;
}

export async function saveCalendarBlocks(blocks: CalendarBlocks) {
  getAdminDb().calendarBlocks = blocks;
  await sbRequest("products", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({
      slug: "__calendar_blocks__",
      data: blocks,
      updated_at: new Date().toISOString(),
    }),
  });
}

export function getLiveProducts(): StoreProduct[] {
  return getAdminDb().products;
}

export function getLiveProductBySlug(slug: string): StoreProduct | undefined {
  return getAdminDb().products.find((p) => p.slug === slug);
}

export async function fetchLiveProductBySlug(
  slug: string
): Promise<StoreProduct | undefined> {
  const all = await fetchAllProducts();
  return all.find((p) => p.slug === slug);
}

// ==========================================
// LIVE WRITES (Supabase + local sync)
// ==========================================
export function addLeadToDb(lead: AdminLead) {
  getAdminDb().leads.unshift(lead);
  void sbRequest("leads", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({
      id: lead.id,
      full_name: lead.fullName,
      email: lead.email,
      whatsapp: lead.whatsapp,
      business_name: lead.businessName || null,
      type: lead.type,
      status: lead.status,
      source: lead.source,
      budget: lead.budget || null,
      service_interest: lead.serviceInterest || null,
      notes: lead.notes || null,
      created_at: lead.createdAt,
    }),
  });
}

export async function addBookingToDb(booking: AdminBooking) {
  getAdminDb().bookings.unshift(booking);
  await sbRequest("bookings", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({
      id: booking.id,
      client_name: booking.clientName,
      business_name: booking.businessName,
      email: booking.email,
      whatsapp: booking.whatsapp,
      service: booking.service,
      date: booking.date,
      time: booking.time,
      amount: booking.amount,
      payment_status: booking.paymentStatus,
      status: booking.status,
      notes: booking.notes || null,
    }),
  });
}

export function addOrderToDb(order: AdminOrder) {
  getAdminDb().orders.unshift(order);
  void sbRequest("orders", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({
      id: order.id,
      buyer_name: order.buyerName,
      email: order.email,
      whatsapp: order.whatsapp,
      product_slug: order.productSlug,
      product_title: order.productTitle,
      product_type: order.productType,
      amount: order.amount,
      payment_method: order.paymentMethod,
      transfer_ref: order.transferRef || null,
      status: order.status,
      created_at: order.createdAt,
    }),
  });
}

export function addTrafficEventToDb(ev: TrafficEvent) {
  const db = getAdminDb();
  db.traffic.unshift(ev);
  if (db.traffic.length > 500) db.traffic = db.traffic.slice(0, 500);

  void sbRequest("traffic", {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({
      path: ev.path,
      source: ev.source,
      device: ev.device,
      timestamp: ev.timestamp,
    }),
  });
}

export async function saveProductToDb(product: StoreProduct) {
  const db = getAdminDb();
  const idx = db.products.findIndex((p) => p.slug === product.slug);
  if (idx >= 0) db.products[idx] = product;
  else db.products.unshift(product);

  await sbRequest("products", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({
      slug: product.slug,
      data: product,
      updated_at: new Date().toISOString(),
    }),
  });
}

export async function updateRecordInDb(
  entity: "lead" | "booking" | "order",
  id: string,
  updates: Record<string, string | undefined>
) {
  const table =
    entity === "lead" ? "leads" : entity === "booking" ? "bookings" : "orders";
  const db = getAdminDb();
  if (entity === "lead") {
    const t = db.leads.find((l) => l.id === id);
    if (t && updates.status) t.status = updates.status as AdminLead["status"];
    if (t && updates.notes !== undefined) t.notes = updates.notes;
  } else if (entity === "booking") {
    const t = db.bookings.find((b) => b.id === id);
    if (t && updates.status) t.status = updates.status as AdminBooking["status"];
    if (t && updates.notes !== undefined) t.notes = updates.notes;
  } else if (entity === "order") {
    const t = db.orders.find((o) => o.id === id);
    if (t && updates.status) t.status = updates.status as AdminOrder["status"];
  }

  await sbRequest(`${table}?id=eq.${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify(updates),
  });
}

export async function deleteRecordInDb(
  entity: "lead" | "booking" | "product",
  id: string
) {
  const db = getAdminDb();
  if (entity === "lead") {
    db.leads = db.leads.filter((l) => l.id !== id);
    await sbRequest(`leads?id=eq.${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  } else if (entity === "booking") {
    db.bookings = db.bookings.filter((b) => b.id !== id);
    await sbRequest(`bookings?id=eq.${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  } else if (entity === "product") {
    db.products = db.products.filter((p) => p.slug !== id);
    await sbRequest(`products?slug=eq.${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  }
}
