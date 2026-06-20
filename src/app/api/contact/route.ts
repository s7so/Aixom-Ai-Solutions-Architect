import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";

const inquirySchema = z.object({
  name: z.string().min(2, "Name is required").max(100),
  email: z.string().email("Valid email is required").max(200),
  company: z.string().max(200).optional().nullable(),
  service: z.string().min(1, "Service is required"),
  budget: z.string().min(1, "Budget is required"),
  timeline: z.string().min(1, "Timeline is required"),
  projectType: z.string().max(200).optional().nullable(),
  message: z.string().min(10, "Please tell us a bit more (min 10 chars)").max(5000),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = inquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0];
      return NextResponse.json(
        { ok: false, error: firstError?.message ?? "Invalid input" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const inquiry = await db.inquiry.create({
      data: {
        name: data.name,
        email: data.email,
        company: data.company ?? null,
        service: data.service,
        budget: data.budget,
        timeline: data.timeline,
        projectType: data.projectType ?? null,
        message: data.message,
        status: "new",
      },
    });

    return NextResponse.json({
      ok: true,
      id: inquiry.id,
      message: "Inquiry received. Our team will reach out within one business day.",
    });
  } catch (err) {
    console.error("[api/contact] error:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong on our end. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    message: "Aixom Ai contact API. Send a POST request to submit an inquiry.",
  });
}
