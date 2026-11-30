import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { PLAN_PRICE_ID, stripe } from "@/lib/stripe";
import { getUserSession } from "@/lib/core/session";

export async function POST(request) {
  try {
    const headersList = await headers();
    const origin = headersList.get("origin") || "http://localhost:3000";

    const user = await getUserSession();
    if (!user) {
      return NextResponse.redirect(
        new URL("/auth/signin?redirect=/plans", origin),
        303,
      );
    }

    const formData = await request.formData();
    const planId = formData.get("plan_id");
    const priceId = PLAN_PRICE_ID[planId];

    console.log("STRIPE CHECKOUT DEBUG:", {
      planId,
      priceId,
      email: user.email,
    });

    if (!priceId) {
      return NextResponse.json(
        { error: `Invalid or unconfigured plan: ${planId || "none"}` },
        { status: 400 },
      );
    }

    const userId = user.id || user._id || "";

    const session = await stripe.checkout.sessions.create({
      customer_email: user.email,
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: "subscription",
      metadata: {
        userId,
        planId,
      },
      subscription_data: {
        metadata: {
          userId,
          planId,
        },
      },
      success_url: `${origin}/plans/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/plans`,
    });

    return NextResponse.redirect(session.url, 303);
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return NextResponse.json(
      { error: err.message },
      { status: err.statusCode || 500 },
    );
  }
}
