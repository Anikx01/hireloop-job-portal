import { Suspense } from "react";
import Link from "next/link";
import { getJobById } from "@/lib/api/jobs";
import { connection } from "next/server";
const CURRENCY_SYMBOLS = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  BDT: "৳",
};

const formatAmount = (value) => {
  const num = Number(value);
  if (Number.isNaN(num)) return value;
  if (num >= 10000) {
    const k = num / 1000;
    return Number.isInteger(k) ? `${k}k` : `${k.toFixed(1)}k`;
  }
  return num.toLocaleString();
};

const formatSalary = (job) => {
  const min = job.salaryMin ?? job.minSalary;
  const max = job.salaryMax ?? job.maxSalary;

  if (!min && !max) return "Negotiable";

  const symbol = CURRENCY_SYMBOLS[job.currency?.toUpperCase()] || "$";
  const range =
    min && max
      ? `${symbol}${formatAmount(min)} – ${symbol}${formatAmount(max)}`
      : `${symbol}${formatAmount(min || max)}`;

  const period = job.frequency
    ? job.frequency.replace(/^per\s+/i, "").trim()
    : Number(min || max) >= 10000
      ? "year"
      : "";

  return period ? `${range} / ${period}` : range;
};

const formatDeadline = (deadline) => {
  if (!deadline) return "Open until filled";
  const parsed = new Date(deadline);
  if (Number.isNaN(parsed.getTime())) return deadline;

  return parsed.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

async function JobDetailsContent({ params }) {
  const { id } = await params;
  const job = await getJobById(id);
  await connection();
  if (!job) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center rounded-2xl border border-white/[0.06] bg-[#121215] px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-white">Job Not Found</h1>
        <p className="mt-2 max-w-md text-sm text-zinc-400">
          This position may have been removed or the link might be invalid.
        </p>
        <Link
          href="/jobs"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#9333EA] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7E22CE]"
        >
          Back to Browse Jobs
        </Link>
      </div>
    );
  }

  const title = job.title || job.jobTitle || "Untitled Role";
  const category = job.category || job.jobCategory || "Open Role";
  const locationLabel = job.location
    ? job.isRemote
      ? `${job.location} (Remote)`
      : job.location
    : job.isRemote
      ? "Remote"
      : "On-site";

  return (
    <div className="space-y-8">
      {/* Subtle Back Navigation */}
      <Link
        href="/jobs"
        className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
      >
        <svg
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
        <span>Back to Open Positions</span>
      </Link>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        {/* Left Column: Company, Title & Sections */}
        <div className="space-y-8 lg:col-span-8">
          {/* Company Header */}
          <div>
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/[0.08] bg-[#1C1C20] text-sm font-bold text-zinc-200">
                {job.companyLogo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={job.companyLogo}
                    alt={job.companyName || "Company logo"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  job.companyName?.charAt(0)?.toUpperCase() || "C"
                )}
              </div>

              <div>
                <p className="text-base font-semibold text-zinc-100">
                  {job.companyName || "Company"}
                </p>
                <p className="text-xs text-zinc-500">{category}</p>
              </div>
            </div>

            <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {title}
            </h1>
          </div>

          {/* Core Responsibilities */}
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">
              Core Responsibilities
            </h2>
            <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-400 sm:text-base">
              {job.responsibilities ||
                job.description ||
                "No responsibilities listed for this role."}
            </p>
          </section>

          {/* Requirements & Credentials */}
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">
              Requirements &amp; Credentials
            </h2>
            <div className="rounded-2xl border border-white/[0.07] bg-[#101013] p-5">
              <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-300">
                {job.requirements || "No specific requirements provided."}
              </p>
            </div>
          </section>

          {/* Benefits & Perks */}
          {job.benefits && (
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-white">
                Benefits &amp; Perks
              </h2>
              <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-400 sm:text-base">
                {job.benefits}
              </p>
            </section>
          )}
        </div>

        {/* Right Column: Job Overview Card */}
        <aside className="lg:sticky lg:top-8 lg:col-span-4">
          <div className="rounded-3xl border border-white/[0.07] bg-[#121215] p-6 sm:p-7">
            <h2 className="text-lg font-semibold text-white">Job Overview</h2>

            <div className="mt-6 space-y-5">
              {/* Location */}
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 text-[#A855F7]">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs text-zinc-500">Location</p>
                  <p className="mt-0.5 text-sm font-semibold text-zinc-100">
                    {locationLabel}
                  </p>
                </div>
              </div>

              {/* Job Type */}
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 text-[#A855F7]">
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
                </span>
                <div>
                  <p className="text-xs text-zinc-500">Job Type</p>
                  <p className="mt-0.5 text-sm font-semibold capitalize text-zinc-100">
                    {job.jobType || "Full-time"}
                  </p>
                </div>
              </div>

              {/* Salary Range */}
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#A855F7]/20 text-[10px] font-bold text-[#C084FC]">
                  $
                </span>
                <div>
                  <p className="text-xs text-zinc-500">Salary Range</p>
                  <p className="mt-0.5 text-sm font-semibold text-zinc-100">
                    {formatSalary(job)}
                  </p>
                </div>
              </div>

              {/* Application Deadline */}
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 text-[#A855F7]">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4" />
                    <path d="M8 2v4" />
                    <path d="M3 10h18" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs text-zinc-500">Application Deadline</p>
                  <p className="mt-0.5 text-sm font-semibold text-zinc-100">
                    {formatDeadline(job.deadline)}
                  </p>
                </div>
              </div>
            </div>

            {/* Apply CTA Button */}
            <Link
              href={`/jobs/${id}/apply`}
              className="mt-7 block w-full rounded-xl bg-[#9333EA] px-5 py-3 text-center text-sm font-semibold text-white shadow-[0_0_24px_rgba(147,51,234,0.35)] transition-colors hover:bg-[#7E22CE]"
            >
              Apply For This Job
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function JobDetailsPage({ params }) {
  return (
    <main className="min-h-screen w-full bg-[#09090B] px-4 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Suspense
          fallback={
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-8">
                <div className="h-12 w-48 animate-pulse rounded-xl bg-[#141416]" />
                <div className="h-12 w-3/4 animate-pulse rounded-xl bg-[#141416]" />
                <div className="h-32 animate-pulse rounded-2xl bg-[#141416]" />
                <div className="h-28 animate-pulse rounded-2xl bg-[#141416]" />
              </div>
              <div className="h-80 animate-pulse rounded-3xl bg-[#141416] lg:col-span-4" />
            </div>
          }
        >
          <JobDetailsContent params={params} />
        </Suspense>
      </div>
    </main>
  );
}
