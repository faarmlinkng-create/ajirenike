// Supabase-ready backend store for /admin Command Center.
// Supports CRM Leads, Strategy Bookings, Dynamic Courses/PDF Catalog,
// Store Orders (Paystack + Bank Transfer Verification), and Traffic Analytics.

import { STORE_PRODUCTS, type StoreProduct } from "./products";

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
  traffic: TrafficEvent[];
}

const globalForDb = globalThis as unknown as { __ajirenikeDb?: InMemoryDB };

function createSeedDb(): InMemoryDB {
  return {
    products: STORE_PRODUCTS.map((p) => ({ ...p })),
    leads: [
      {
        id: "APP-DEMO01",
        fullName: "Chidi Okafor",
        email: "chidi@velvetglow.ng",
        whatsapp: "+2348031122334",
        businessName: "Velvet Glow Skincare",
        type: "qualified_application",
        status: "Qualified",
        source: "Instagram (@Ajirenikebabatope)",
        budget: "₦1,500,000 / month",
        serviceInterest: "The Eight-Figure System",
        notes: "Strong product, losing late-night WhatsApp DMs.",
        createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
      },
      {
        id: "GUIDE-DEMO02",
        fullName: "Amina Bello",
        email: "amina@lagosliving.co",
        whatsapp: "+2348094455667",
        businessName: "Lagos Living Decor",
        type: "lead_magnet",
        status: "New",
        source: "Instagram (@Ajirenikebabatope)",
        serviceInterest: "1,000 Customers PDF Guide",
        notes: "Downloaded from homepage pop-up.",
        createdAt: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
      },
      {
        id: "APP-DEMO03",
        fullName: "David Mensah",
        email: "david@primeestates.uk",
        whatsapp: "+447700900123",
        businessName: "Prime Estates London",
        type: "qualified_application",
        status: "Paid",
        source: "Direct / Referral",
        budget: "$2,500 / month",
        serviceInterest: "Paid Ad Setup & Scaling",
        notes: "Booked 90-Day Strategy Session.",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 14).toISOString(),
      },
    ],
    bookings: [
      {
        id: "BK-1001",
        clientName: "David Mensah",
        businessName: "Prime Estates London",
        email: "david@primeestates.uk",
        whatsapp: "+447700900123",
        service: "90-Day Growth Strategy Session",
        date: "2027-01-04",
        time: "14:00 WAT",
        amount: "$35",
        paymentStatus: "Paid",
        status: "Confirmed",
        notes: "Focus on Meta & Google Search ads for diaspora buyers.",
      },
      {
        id: "BK-1002",
        clientName: "Chidi Okafor",
        businessName: "Velvet Glow Skincare",
        email: "chidi@velvetglow.ng",
        whatsapp: "+2348031122334",
        service: "90-Day Growth Strategy Session",
        date: "2027-01-06",
        time: "11:00 WAT",
        amount: "₦50,000",
        paymentStatus: "Pending",
        status: "Confirmed",
        notes: "Interested in 8FS + AI WhatsApp assistant.",
      },
    ],
    orders: [
      {
        id: "ORD-8001",
        buyerName: "Tunde Adeyemi",
        email: "tunde@freshmart.ng",
        whatsapp: "+2348023344556",
        productSlug: "psychology-of-selling",
        productTitle: "The Psychology of Selling Online",
        productType: "video-course",
        amount: "₦45,000",
        paymentMethod: "Paystack / Card",
        status: "Paid",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
      },
      {
        id: "ORD-8002",
        buyerName: "Grace Eze",
        email: "grace@glowcraft.ng",
        whatsapp: "+2348189988776",
        productSlug: "brand-people-love-playbook",
        productTitle: "How to Build a Brand People Love",
        productType: "pdf-playbook",
        amount: "₦15,000",
        paymentMethod: "Bank Transfer",
        transferRef: "GTB-TRF-992841",
        status: "Pending Verification",
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      },
    ],
    traffic: [
      { path: "/", source: "Instagram", device: "Mobile", timestamp: new Date().toISOString() },
      { path: "/", source: "Instagram", device: "Mobile", timestamp: new Date().toISOString() },
      { path: "/store", source: "Instagram", device: "Mobile", timestamp: new Date().toISOString() },
      { path: "/book", source: "Instagram", device: "Mobile", timestamp: new Date().toISOString() },
      { path: "/services/growth-system", source: "Google", device: "Desktop", timestamp: new Date().toISOString() },
      { path: "/services/ad-setup", source: "WhatsApp", device: "Mobile", timestamp: new Date().toISOString() },
      { path: "/", source: "Direct", device: "Desktop", timestamp: new Date().toISOString() },
      { path: "/store/psychology-of-selling", source: "Instagram", device: "Mobile", timestamp: new Date().toISOString() },
    ],
  };
}

export function getAdminDb(): InMemoryDB {
  if (!globalForDb.__ajirenikeDb) {
    globalForDb.__ajirenikeDb = createSeedDb();
  }
  return globalForDb.__ajirenikeDb;
}

export function getLiveProducts(): StoreProduct[] {
  return getAdminDb().products;
}

export function getLiveProductBySlug(slug: string): StoreProduct | undefined {
  return getAdminDb().products.find((p) => p.slug === slug);
}

export function addLeadToDb(lead: AdminLead) {
  const db = getAdminDb();
  db.leads.unshift(lead);
}

export function addOrderToDb(order: AdminOrder) {
  const db = getAdminDb();
  db.orders.unshift(order);
}

export function addTrafficEventToDb(ev: TrafficEvent) {
  const db = getAdminDb();
  db.traffic.unshift(ev);
  if (db.traffic.length > 500) {
    db.traffic = db.traffic.slice(0, 500);
  }
}
