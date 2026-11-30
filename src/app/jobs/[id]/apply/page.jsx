import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getUserSession } from "@/lib/core/session";
import { getJobById } from "@/lib/api/jobs";
import { getApplicationsByApplicant } from "@/lib/api/applications";
import { getPlanById } from "@/lib/api/plans";
import JobApply from "./JobApply";

const DEFAULT_PLAN = {
  id: "seeker_free",
  name: "Free",
  maxApplicationsPerMonth: 3,
};

async function ApplyContent({ params }) {
  const { id } = await params;
  const user = await getUserSession();

  if (!user) {
    redirect(`/auth/signin?redirect=/jobs/${id}/apply`);
  }

  if (user.role !== "seeker") {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-zinc-950 p-6 text-center text-white">
        <p className="max-w-lg text-lg text-zinc-400">
          Only job seekers can apply for positions. Please sign in with a seeker
          account to proceed.
        </p>
        <Link
          href={`/jobs/${id}`}
          className="mt-6 rounded-xl border border-white/10 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-zinc-800"
        >
          Back to Job Details
        </Link>
      </div>
    );
  }

  const applicantId = user.id || user._id;
  const [applications, job, fetchedPlan] = await Promise.all([
    getApplicationsByApplicant(applicantId),
    getJobById(id),
    getPlanById(user?.plan || "seeker_free"),
  ]);

  const plan = fetchedPlan?.maxApplicationsPerMonth
    ? fetchedPlan
    : DEFAULT_PLAN;

  if (!job) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-zinc-950 p-6 text-center text-white">
        <p className="text-lg text-zinc-400">Job not found.</p>
        <Link
          href="/jobs"
          className="mt-6 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Browse Open Jobs
        </Link>
      </div>
    );
  }

  const appliedCount = applications.length;
  const hasReachedLimit = appliedCount >= plan.maxApplicationsPerMonth;
  const usagePercent = Math.min(
    100,
    Math.round((appliedCount / plan.maxApplicationsPerMonth) * 100),
  );

  return (
    <main className="min-h-screen w-full bg-[#09090B] px-4 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-2xl space-y-6">
        <Link
          href={`/jobs/${id}`}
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
          <span>Back to Job Details</span>
        </Link>

        {/* Monthly Quota Status Card */}
        <section className="rounded-2xl border border-white/[0.08] bg-[#101014] p-6 shadow-xl">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
                Monthly Quota Status
              </p>
              <h2 className="mt-1 text-base font-semibold text-white sm:text-lg">
                You have applied to{" "}
                <span className="text-blue-400">{appliedCount}</span> out of{" "}
                <span className="text-zinc-300">
                  {plan.maxApplicationsPerMonth}
                </span>{" "}
                positions
              </h2>
            </div>

            <span className="rounded-full border border-white/[0.1] bg-[#18181D] px-3 py-1 text-xs text-zinc-400">
              Current Plan:{" "}
              <span className="font-semibold text-zinc-100">{plan.name}</span>
            </span>
          </div>

          {/* Quota Progress Bar */}
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-zinc-800/90">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                hasReachedLimit ? "bg-rose-500" : "bg-blue-500"
              }`}
              style={{ width: `${usagePercent}%` }}
            />
          </div>

          {/* Upgrade Callout Box */}
          <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl border border-blue-500/20 bg-blue-950/25 p-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 shrink-0 text-blue-400">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                  <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                  <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                  <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                </svg>
              </span>
              <p className="text-xs leading-relaxed text-blue-200/80 sm:text-[13px]">
                Need to apply for more positions? Upgrade your account to unlock
                unlimited job submissions.
              </p>
            </div>

            <Link
              href="/plans"
              className="shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-center text-xs font-semibold text-white transition-colors hover:bg-blue-500"
            >
              View Plans
            </Link>
          </div>
        </section>

        {/* Application Form or Limit Reached State */}
        {hasReachedLimit ? (
          <section className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.06] bg-[#101014] px-6 py-12 text-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-[#18181D] text-zinc-400">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
            </div>

            <h3 className="mt-4 text-base font-semibold text-white">
              Application Limit Reached
            </h3>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-zinc-400 sm:text-sm">
              You have exhausted your free credits for this calendar cycle.
              Upgrade your tier to resume submitting applications immediately.
            </p>
          </section>
        ) : (
          <JobApply applicant={user} job={job} />
        )}
      </div>
    </main>
  );
}

const ApplyPage = ({ params }) => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[75vh] items-center justify-center bg-[#09090B] text-sm text-zinc-400">
          Loading application form...
        </div>
      }
    >
      <ApplyContent params={params} />
    </Suspense>
  );
};

export default ApplyPage;
