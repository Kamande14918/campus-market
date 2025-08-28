// app/api/checkout/route.ts
// Update the import path if necessary, for example:
import { prisma } from "@/lib/prisma";
import { stripe } from "../../../../lib/stripe";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../../../lib/auth";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const items: { id: string; qty: number }[] = body.items ?? [];

    // fetch products from DB to compute prices & validation
    const productIds = items.map((i) => i.id);
    const products = await prisma.product.findMany({ where: { id: { in: productIds } } });

    // compute total and create order + items
    const total = items.reduce((sum, it) => {
      const p = products.find((x) => x.id === it.id)!;
      return sum + p.price * it.qty;
    }, 0);

    const order = await prisma.order.create({
      data: {
        userId: (session as any).user.id,
        total,
        status: "PENDING",
        items: {
          create: items.map((it) => {
            const p = products.find((x) => x.id === it.id)!;
            return {
              productId: p.id,
              qty: it.qty,
              unitPrice: p.price,
            };
          }),
        },
      },
      include: { items: true },
    });

    const line_items = items.map((it) => {
      const p = products.find((x) => x.id === it.id)!;
      return {
        price_data: {
          currency: "usd",
          product_data: { name: p.name },
          unit_amount: p.price,
        },
        quantity: it.qty,
      };
    });

    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_APP_URL ?? process.env.NEXTAUTH_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL ?? process.env.NEXTAUTH_URL}/cart`,
      metadata: { orderId: order.id },
    });

    return NextResponse.json({ url: stripeSession.url });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err.message || "Server error" }, { status: 500 });
  }
}
