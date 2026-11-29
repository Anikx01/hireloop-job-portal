import { Suspense } from "react";
import { redirect } from "next/navigation";
import CompanyProfile from "./CompanyProfile";
import { getUserSession } from "@/lib/core/session";
import { getRecruiterCompany } from "@/lib/api/companies";

async function CompanyLoader() {
  const user = await getUserSession();

  if (!user) {
    redirect("/auth/signin");
  }

  const company = await getRecruiterCompany(user.id);

  return (
    <div>
      <CompanyProfile recruiter={user} recruiterCompany={company} />
    </div>
  );
}

const CompanyPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[75vh] items-center justify-center text-sm text-zinc-400">
          Loading workspace...
        </div>
      }
    >
      <CompanyLoader />
    </Suspense>
  );
};

export default CompanyPage;
