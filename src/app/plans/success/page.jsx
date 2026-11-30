import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { stripe } from "@/lib/stripe";
import { createSubscription } from "@/lib/actions/subscriptions";

const PLAN_LABELS = {
  seeker_pro: "Job Seeker Pro",
  seeker_premium: "Job Seeker Premium",
  recruiter_growth: "Recruiter Growth",
  recruiter_enterprise: "Recruiter Enterprise",
};

async function SuccessContent({ searchParams }) {
  await connection();
  const { session_id } = await searchParams;

  if (!session_id) {
    redirect("/plans");
  }

  let session;
  try {
    session = await stripe.checkout.sessions.retrieve(session_id, {
      expand: ["line_items", "payment_intent"],
    });
  } catch {
    redirect("/plans");
  }

  if (session.status === "open") {
    redirect("/plans");
  }

  const customerEmail =
    session.customer_details?.email || session.customer_email;
  const planId = session.metadata?.planId;
  const planName = PLAN_LABELS[planId] || "Premium Subscription";

  if (session.status === "complete" && customerEmail && planId) {
    const subsInfo = {
      email: customerEmail,
      planId,
      sessionId: session.id,
    };

    try {
      const result = await createSubscription(subsInfo);
      console.log("Subscription saved:", result);
    } catch (error) {
      console.error("Failed to save subscription:", error);
    }
  }

  return (
    <main className="flex min-h-[80vh] w-full items-center justify-center bg-[#09090B] px-4 py-16 text-white">
      <div className="w-full max-w-lg rounded-2xl border border-white/[0.08] bg-[#101014] p-8 text-center shadow-xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
          <svg
            className="h-7 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>

        <p className="mt-5 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
          Payment Successful
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Welcome to {planName}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Your subscription is active.
          {customerEmail ? (
            <>
              {" "}
              A confirmation receipt has been sent to{" "}
              <span className="font-medium text-zinc-200">{customerEmail}</span>
              .
            </>
          ) : null}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/jobs"
            className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
          >
            Browse Jobs
          </Link>
          <Link
            href="/plans"
            className="rounded-xl border border-white/[0.08] bg-[#1B1B22] px-6 py-2.5 text-sm font-semibold text-zinc-200 transition-colors hover:bg-[#24242D]"
          >
            View Plans
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function SuccessPage({ searchParams }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[80vh] items-center justify-center bg-[#09090B] text-sm text-zinc-400">
          Confirming your subscription...
        </div>
      }
    >
      <SuccessContent searchParams={searchParams} />
    </Suspense>
  );
}
