import { Suspense } from "react";
import PostJobForm from "./PostJobForm";
import { getLoggedInRecruiterCompany } from "@/lib/api/companies";

async function PostJobContent() {
  const company = await getLoggedInRecruiterCompany();

  return (
    <div>
      <PostJobForm company={company} />
    </div>
  );
}

const PostJobPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[75vh] items-center justify-center text-sm text-zinc-400">
          Loading job form...
        </div>
      }
    >
      <PostJobContent />
    </Suspense>
  );
};

export default PostJobPage;
