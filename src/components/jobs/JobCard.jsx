import Link from "next/link";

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

  if (!min && !max) return "Salary negotiable";

  const symbol = CURRENCY_SYMBOLS[job.currency?.toUpperCase()] || "$";
  const range =
    min && max
      ? `${symbol}${formatAmount(min)}–${symbol}${formatAmount(max)}`
      : `${symbol}${formatAmount(min || max)}`;

  const period = job.frequency
    ? job.frequency.replace(/^per\s+/i, "").trim()
    : Number(min || max) >= 10000
      ? "year"
      : "";

  return period ? `${range} / ${period}` : range;
};

export default function JobCard({ job }) {
  if (!job) return null;

  const title = job.title || job.jobTitle || "Untitled Role";
  const summary = job.responsibilities || job.description || "";
  const locationLabel = job.location || (job.isRemote ? "Remote" : "On-site");
  const salaryLabel = formatSalary(job);

  return (
    <article className="group flex h-full flex-col justify-between rounded-3xl border border-white/[0.06] bg-[#141416] p-6 text-white transition-all duration-200 hover:border-white/[0.14] hover:bg-[#18181B]">
      <div>
        {/* Company Logo & Name */}
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#222226] text-xs font-bold text-zinc-200">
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
          <span className="truncate text-sm font-medium text-zinc-300">
            {job.companyName || "Company"}
          </span>
        </div>

        {/* Job Title & Short Summary */}
        <h3 className="mt-4 line-clamp-1 text-2xl font-bold tracking-tight text-white">
          {title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
          {summary}
        </p>

        {/* Pill Badges */}
        <div className="mt-5 flex flex-wrap gap-2.5">
          {/* Location Pill */}
          <span className="inline-flex items-center gap-2 rounded-full bg-[#222226] px-3.5 py-1.5 text-xs font-medium text-zinc-200">
            <svg
              className="h-3.5 w-3.5 shrink-0 text-[#9D7BFF]"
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
            <span className="truncate">{locationLabel}</span>
          </span>

          {/* Job Type Pill */}
          {job.jobType && (
            <span className="inline-flex items-center gap-2 rounded-full bg-[#222226] px-3.5 py-1.5 text-xs font-medium capitalize text-zinc-200">
              <svg
                className="h-3.5 w-3.5 shrink-0 text-[#9D7BFF]"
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
              <span>{job.jobType}</span>
            </span>
          )}

          {/* Salary Pill */}
          <span className="inline-flex items-center gap-2 rounded-full bg-[#222226] px-3.5 py-1.5 text-xs font-medium text-zinc-200">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#9D7BFF]/20 text-[10px] font-bold text-[#B399FF]">
              $
            </span>
            <span>{salaryLabel}</span>
          </span>
        </div>

        {/* Divider */}
        <hr className="my-5 border-white/[0.07]" />

        {/* Requirements & Benefits */}
        <div className="space-y-1.5 text-xs">
          {job.requirements && (
            <p className="line-clamp-1 text-zinc-400">
              <span className="font-semibold text-zinc-200">Requirements:</span>{" "}
              {job.requirements}
            </p>
          )}
          {job.benefits && (
            <p className="line-clamp-1 text-zinc-400">
              <span className="font-semibold text-zinc-200">Benefits:</span>{" "}
              {job.benefits}
            </p>
          )}
        </div>
      </div>

      {/* Apply CTA */}
      <div className="mt-6">
        <Link
          href={`/jobs/${job._id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#9D7BFF]"
        >
          <span>Apply Now</span>
          <svg
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
