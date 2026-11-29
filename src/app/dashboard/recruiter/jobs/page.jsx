import { Suspense } from "react";
import Link from "next/link";
import { getCompanyJobs } from "@/lib/api/jobs";
import { getLoggedInRecruiterCompany } from "@/lib/api/companies";

const getStatusBadgeClasses = (status) => {
  switch (status?.toLowerCase()) {
    case "active":
      return {
        wrapper: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400",
        dot: "bg-emerald-400",
      };
    case "inactive":
    case "closed":
      return {
        wrapper: "border-rose-500/25 bg-rose-500/10 text-rose-400",
        dot: "bg-rose-400",
      };
    default:
      return {
        wrapper: "border-amber-500/25 bg-amber-500/10 text-amber-400",
        dot: "bg-amber-400",
      };
  }
};

const formatSalary = (job) => {
  if (!job.salaryMin && !job.salaryMax) return "Not specified";
  const range =
    job.salaryMin && job.salaryMax
      ? `€${job.salaryMin} - €${job.salaryMax}`
      : `€${job.salaryMin || job.salaryMax}`;
  return job.frequency ? `${range} ${job.frequency}` : range;
};

async function RecruiterJobsContent() {
  const company = await getLoggedInRecruiterCompany();

  if (!company?._id) {
    return (
      <div className="flex min-h-[75vh] w-full items-center justify-center bg-[#0C0C0F] px-4 py-12 text-white">
        <div className="flex w-full max-w-xl flex-col items-center rounded-2xl border border-white/[0.06] bg-[#121216] px-6 py-14 text-center shadow-lg">
          <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            No Company Registered Yet
          </h1>
          <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-400">
            Register your company profile first to view and manage your job
            listings.
          </p>
          <Link
            href="/dashboard/recruiter/company"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#665DF5] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#584EE8]"
          >
            Go to Company Profile
          </Link>
        </div>
      </div>
    );
  }

  const jobs = (await getCompanyJobs(company._id)) || [];

  return (
    <div className="min-h-screen w-full bg-[#0C0C0F] px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Manage Jobs
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Showing {jobs.length} {jobs.length === 1 ? "listing" : "listings"}{" "}
              for <span className="text-zinc-200">{company.companyName}</span>
            </p>
          </div>

          <Link
            href="/dashboard/recruiter/jobs/new"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#665DF5] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(102,93,245,0.35)] transition-colors hover:bg-[#584EE8]"
          >
            <span>Post New Job</span>
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
          </Link>
        </div>

        {/* Empty Jobs State or Jobs Table */}
        {jobs.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border border-white/[0.06] bg-[#121216] px-6 py-16 text-center">
            <h2 className="text-lg font-semibold text-white">
              No Jobs Posted Yet
            </h2>
            <p className="mt-2 max-w-md text-sm text-zinc-400">
              Create your first job listing for {company.companyName} to start
              receiving applications.
            </p>
            <Link
              href="/dashboard/recruiter/jobs/new"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              Create First Job
            </Link>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-[#121216]">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/[0.06] bg-[#17171C] text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  <tr>
                    <th className="px-6 py-4">Job Role</th>
                    <th className="px-6 py-4">Type &amp; Location</th>
                    <th className="px-6 py-4">Salary</th>
                    <th className="px-6 py-4">Deadline</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {jobs.map((job) => {
                    const statusStyle = getStatusBadgeClasses(job.status);

                    return (
                      <tr
                        key={job._id}
                        className="transition-colors hover:bg-white/[0.02]"
                      >
                        <td className="px-6 py-4">
                          <p className="font-semibold text-zinc-100">
                            {job.title}
                          </p>
                          <p className="mt-0.5 text-xs text-zinc-400">
                            {job.category}
                          </p>
                        </td>

                        <td className="px-6 py-4">
                          <p className="text-zinc-200">{job.jobType}</p>
                          <p className="mt-0.5 text-xs text-zinc-400">
                            {job.isRemote
                              ? job.location
                                ? `Remote · ${job.location}`
                                : "Remote"
                              : job.location || "On-site"}
                          </p>
                        </td>

                        <td className="px-6 py-4 text-zinc-300">
                          {formatSalary(job)}
                        </td>

                        <td className="px-6 py-4 text-zinc-400">
                          {job.deadline || "—"}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium capitalize ${statusStyle.wrapper}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
                            />
                            {job.status || "active"}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              href={`/jobs/${job._id}`}
                              title="View Job"
                              className="rounded-lg border border-white/[0.08] bg-[#1A1A1F] p-2 text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
                            >
                              <svg
                                className="h-4 w-4"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                                <circle cx="12" cy="12" r="3" />
                              </svg>
                            </Link>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function RecruiterJobsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[75vh] items-center justify-center bg-[#0C0C0F] text-sm text-zinc-400">
          Loading jobs...
        </div>
      }
    >
      <RecruiterJobsContent />
    </Suspense>
  );
}
