import { NextResponse } from "next/server";
import { addBookingToDb, fetchCalendarBlocks } from "@/lib/store-db";
import { sendBrevoBookingConfirmationEmails } from "@/lib/brevo";

interface BookingPayload {
  applicationId?: string;
  name: string;
  email: string;
  whatsapp: string;
  businessName: string;
  serviceInterest: string;
  date: string;
  dateLabel: string;
  time: string;
  website?: string;
  monthlyCustomerGoal?: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as BookingPayload;

    if (
      !body.name?.trim() ||
      !body.email?.trim() ||
      !body.whatsapp?.trim() ||
      !body.businessName?.trim() ||
      !body.date?.trim() ||
      !body.time?.trim()
    ) {
      return NextResponse.json(
        { error: "Please select a valid date and time to confirm your call." },
        { status: 400 }
      );
    }

    const blocks = await fetchCalendarBlocks();
    if (
      blocks.blockedDates.includes(body.date.trim()) ||
      (blocks.blockedSlots[body.date.trim()] || []).includes(body.time.trim())
    ) {
      return NextResponse.json(
        {
          error:
            "That date or time slot is already booked. Please select another available time.",
        },
        { status: 409 }
      );
    }

    const bookingId =
      body.applicationId?.trim() ||
      `CALL-${Date.now().toString(36).toUpperCase()}`;

    await addBookingToDb({
      id: bookingId,
      clientName: body.name.trim(),
      businessName: body.businessName.trim(),
      email: body.email.trim(),
      whatsapp: body.whatsapp.trim(),
      service: body.serviceInterest || "Eight-Figure System (8FS)",
      date: body.dateLabel || body.date,
      time: body.time.trim(),
      amount: "Free Strategy Call",
      paymentStatus: "Paid",
      status: "Confirmed",
      notes: [
        body.website ? `Brand link: ${body.website}` : "",
        body.monthlyCustomerGoal ? `Goal: ${body.monthlyCustomerGoal}` : "",
      ]
        .filter(Boolean)
        .join(" | ") || undefined,
    });

    await sendBrevoBookingConfirmationEmails({
      bookingId,
      email: body.email.trim(),
      fullName: body.name.trim(),
      whatsapp: body.whatsapp.trim(),
      businessName: body.businessName.trim(),
      serviceInterest: body.serviceInterest || "Eight-Figure System (8FS)",
      dateLabel: body.dateLabel || body.date,
      time: body.time.trim(),
      website: body.website?.trim(),
      monthlyCustomerGoal: body.monthlyCustomerGoal?.trim(),
    });

    return NextResponse.json({
      ok: true,
      bookingId,
    });
  } catch {
    return NextResponse.json(
      { error: "Could not confirm your slot right now. Please try again." },
      { status: 500 }
    );
  }
}
