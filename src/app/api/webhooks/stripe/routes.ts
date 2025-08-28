// app/api/webhooks/stripe/route.ts
import { stripe } from "../../../../../lib/stripe";
import { prisma } from "../../../../../lib/prisma";
import { NextResponse } from "next/server";

export const runtime = "nodejs"; // need node runtime for raw body

export async function POST(req: Request) {
  const signature = req.headers.get("stripe-signature")!;
  const buf = await req.arrayBuffer();
  const raw = Buffer.from(buf);

  let event;
  try {
    event = stripe.webhooks.constructEvent(raw, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err: any) {
    console.error("Webhook signature verification failed:", err.message);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as any;
    const orderId = session.metadata?.orderId;
    if (orderId) {
      await prisma.order.update({
        where: { id: orderId },
        data: { status: "PAID" },
      });
      console.log(`Order ${orderId} marked PAID.`);
    }
  }

  return NextResponse.json({ received: true });
}
