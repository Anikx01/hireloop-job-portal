import { Suspense } from "react";
import { connection } from "next/server";
import JobListingContainer from "@/components/jobs/JobListingContainer";
import { getJobs } from "@/lib/api/jobs";

async function JobsDataLoader() {
  await connection();
  const jobs = await getJobs();
  return <JobListingContainer jobs={jobs} />;
}

export default function JobsPage() {
  return (
    <main className="min-h-screen w-full bg-[#09090B] px-4 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Suspense
          fallback={
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="h-9 w-56 animate-pulse rounded-lg bg-[#141416]" />
                <div className="h-4 w-72 animate-pulse rounded-lg bg-[#141416]" />
              </div>
              <div className="h-28 animate-pulse rounded-2xl border border-white/[0.06] bg-[#111114]" />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[...Array(6)].map((_, idx) => (
                  <div
                    key={idx}
                    className="h-72 animate-pulse rounded-3xl border border-white/[0.06] bg-[#141416]"
                  />
                ))}
              </div>
            </div>
          }
        >
          <JobsDataLoader />
        </Suspense>
      </div>
    </main>
  );
}
