"use client";

import { useState } from "react";
import Link from "next/link";

const PLANS = {
  seeker: [
    {
      id: "seeker_free",
      name: "Free",
      description:
        "Essential features for getting started and organizing your initial search tracking.",
      price: "$0",
      period: "/forever",
      icon: "user",
      popular: false,
      features: [
        "Browse & save up to 10 jobs",
        "Apply to up to 3 jobs per month",
        "Basic profile page",
        "Standard email alerts",
      ],
      buttonText: "Get Started",
      href: "/jobs",
    },
    {
      id: "seeker_pro",
      name: "Pro",
      description:
        "Our most popular option for serious active candidates looking to rapidly accelerate landing a role.",
      price: "$19",
      period: "/month",
      icon: "star-blue",
      popular: true,
      features: [
        "Apply to up to 30 jobs per month",
        "Unlimited saved jobs",
        "Advanced application tracking dashboard",
        "Comprehensive salary insights",
      ],
      buttonText: "Upgrade to Pro",
    },
    {
      id: "seeker_premium",
      name: "Premium",
      description:
        "Uncapped potential and priority visibility tools tailored for elite competitive talent placement.",
      price: "$39",
      period: "/month",
      icon: "star-purple",
      popular: false,
      features: [
        "Everything in Pro + Unlimited applications",
        "Profile boost directly to recruiter feeds",
        "Early access to freshly published jobs",
        "24/7 Priority customer support queue",
      ],
      buttonText: "Go Premium",
    },
  ],
  recruiter: [
    {
      id: "recruiter_free",
      name: "Free",
      description:
        "Ideal baseline solution matching startups launching their initial hiring infrastructure pipeline.",
      price: "$0",
      period: "/forever",
      icon: "briefcase",
      popular: false,
      features: [
        "Up to 3 active job posts simultaneously",
        "Basic applicant management pipeline",
        "Standard organic listing search visibility",
        "Great for a company's first year of hiring",
      ],
      buttonText: "Start Free Posting",
      href: "/dashboard/recruiter/jobs/new",
    },
    {
      id: "recruiter_growth",
      name: "Growth",
      description:
        "Built for growing companies hiring across multiple engineering and product roles.",
      price: "$49",
      period: "/month",
      icon: "star-blue",
      popular: true,
      features: [
        "Up to 15 active job listings",
        "Featured placement in job feeds",
        "Candidate pipeline & status tracking",
        "Team collaboration seats (up to 5)",
      ],
      buttonText: "Upgrade to Growth",
    },
    {
      id: "recruiter_enterprise",
      name: "Enterprise",
      description:
        "Full-scale recruiting power with unlimited listings and dedicated hiring support.",
      price: "$129",
      period: "/month",
      icon: "star-purple",
      popular: false,
      features: [
        "Unlimited active job listings",
        "Top-of-feed priority spotlight",
        "Custom branding & verified badge",
        "Dedicated account manager & API access",
      ],
      buttonText: "Go Enterprise",
    },
  ],
};

function PlanIcon({ type }) {
  if (type === "user") {
    return (
      <svg
        className="h-4 w-4 text-zinc-400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    );
  }

  if (type === "briefcase") {
    return (
      <svg
        className="h-4 w-4 text-zinc-400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    );
  }

  return (
    <svg
      className={`h-4 w-4 ${
        type === "star-purple" ? "text-purple-400" : "text-blue-400"
      }`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export default function PricingPage() {
  const [audience, setAudience] = useState("seeker");

  const activePlans = PLANS[audience];

  return (
    <main className="min-h-screen w-full bg-[#09090B] px-4 py-16 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-blue-500 uppercase">
            Transparent Pricing
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Flexible plans tailored to your goals
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Whether you are an ambitious job seeker hunting for your next
            milestone or an expanding operation tracking down pristine talent,
            we have got you covered.
          </p>

          {/* Audience Switcher */}
          <div className="mt-8 inline-flex items-center rounded-xl border border-white/[0.08] bg-[#111115] p-1">
            <button
              type="button"
              onClick={() => setAudience("seeker")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                audience === "seeker"
                  ? "bg-[#232329] text-white shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>For Job Seekers</span>
            </button>

            <button
              type="button"
              onClick={() => setAudience("recruiter")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                audience === "recruiter"
                  ? "bg-[#232329] text-white shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
              <span>For Recruiters</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {activePlans.map((plan) => {
            const buttonClasses = `block w-full cursor-pointer rounded-xl px-4 py-3 text-center text-xs font-semibold transition-colors duration-200 ${
              plan.popular
                ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30 hover:bg-blue-500"
                : "border border-white/[0.08] bg-[#1B1B22] text-zinc-100 hover:bg-[#24242D]"
            }`;

            return (
              <article
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-7 transition-all duration-200 ${
                  plan.popular
                    ? "border-blue-500/70 bg-[#111219] shadow-[0_0_40px_rgba(37,99,235,0.14)]"
                    : "border-white/[0.08] bg-[#101014] hover:border-white/[0.15]"
                }`}
              >
                {/* Floating Most Popular Pill */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="rounded-full bg-blue-600 px-3.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase shadow-md">
                      Most Popular
                    </span>
                  </div>
                )}

                <div>
                  {/* Plan Title & Icon */}
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-lg font-bold text-white">
                      {plan.name}
                    </h2>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.07] bg-[#18181E]">
                      <PlanIcon type={plan.icon} />
                    </span>
                  </div>

                  {/* Description */}
                  <p className="mt-3 min-h-[3rem] text-xs leading-relaxed text-zinc-400">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mt-6 flex items-baseline gap-1.5 border-b border-white/[0.07] pb-6">
                    <span className="text-4xl font-bold tracking-tight text-white">
                      {plan.price}
                    </span>
                    <span className="text-xs text-zinc-500">{plan.period}</span>
                  </div>

                  {/* Features List */}
                  <ul className="mt-6 space-y-3.5">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-xs text-zinc-300"
                      >
                        <svg
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Plan Action CTA */}
                <div className="mt-8">
                  {plan.href ? (
                    <Link href={plan.href} className={buttonClasses}>
                      {plan.buttonText}
                    </Link>
                  ) : (
                    <form action="/api/checkout_sessions" method="POST">
                      <input type="hidden" name="plan_id" value={plan.id} />
                      <section>
                        <button
                          type="submit"
                          role="link"
                          className={buttonClasses}
                        >
                          {plan.buttonText}
                        </button>
                      </section>
                    </form>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
