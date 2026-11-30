"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "@heroui/react";
import { submitApplication } from "@/lib/actions/applications";

const INITIAL_FORM_DATA = {
  resumeLink: "",
  portfolioLink: "",
  additionalNotes: "",
};

const JobApply = ({ job, applicant }) => {
  const router = useRouter();
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const jobTitle = job?.title || job?.jobTitle || "this position";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleClear = () => {
    setFormData(INITIAL_FORM_DATA);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const submissionData = {
        jobId: job?._id,
        jobTitle,
        companyId: job?.companyId || "",
        companyName: job?.companyName || "",
        applicantId: applicant?.id || applicant?._id || "",
        applicantName: applicant?.name || "",
        applicantEmail: applicant?.email || "",
        ...formData,
      };

      const res = await submitApplication(submissionData);

      if (res?.insertedId) {
        toast.success("Application submitted successfully!");
        setFormData(INITIAL_FORM_DATA);
        router.refresh();
      } else {
        toast.error("Could not submit application. Please try again.");
      }
    } catch (error) {
      console.error("Application submit error:", error);
      toast.error(error?.message || "Failed to submit application");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBase =
    "w-full rounded-lg border border-zinc-700/80 bg-[#141417] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 transition-colors focus:border-blue-500 focus:outline-none";

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-zinc-800 bg-[#101013] p-6 shadow-xl sm:p-7">
      {/* Header */}
      <div className="border-b border-zinc-800 pb-5">
        <p className="text-[11px] font-semibold tracking-wider text-blue-500 uppercase">
          Application Form
        </p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-white">
          Apply for this position
        </h1>
        <p className="mt-1 text-xs text-zinc-400">
          Applying as:{" "}
          <span className="font-semibold text-zinc-200">
            {applicant?.name || "Job Seeker"}
          </span>{" "}
          {applicant?.email ? `(${applicant.email})` : ""}
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          Role: <span className="text-zinc-300">{jobTitle}</span>
          {job?.companyName ? ` at ${job.companyName}` : ""}
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        {/* Resume Link */}
        <div>
          <label
            htmlFor="resumeLink"
            className="mb-2 flex items-center gap-2 text-xs font-semibold text-zinc-200"
          >
            <svg
              className="h-3.5 w-3.5 text-zinc-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <span>
              Resume Link <span className="text-rose-400">*</span>
            </span>
          </label>
          <input
            id="resumeLink"
            name="resumeLink"
            type="text"
            required
            value={formData.resumeLink}
            onChange={handleChange}
            placeholder="https://drive.google.com/file/d/..."
            className={inputBase}
          />
          <p className="mt-1.5 text-[11px] text-zinc-500">
            Provide a public link to your resume (Google Drive, Notion, Dropbox,
            etc.)
          </p>
        </div>

        {/* Portfolio / Website */}
        <div>
          <label
            htmlFor="portfolioLink"
            className="mb-2 flex items-center gap-2 text-xs font-semibold text-zinc-200"
          >
            <svg
              className="h-3.5 w-3.5 text-zinc-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
            <span>
              Portfolio / Website{" "}
              <span className="font-normal text-zinc-500">(Optional)</span>
            </span>
          </label>
          <input
            id="portfolioLink"
            name="portfolioLink"
            type="text"
            value={formData.portfolioLink}
            onChange={handleChange}
            placeholder="https://yourportfolio.com"
            className={inputBase}
          />
          <p className="mt-1.5 text-[11px] text-zinc-500">
            Link to your GitHub, Behance, or personal website.
          </p>
        </div>

        {/* Short Message / Notes */}
        <div>
          <label
            htmlFor="additionalNotes"
            className="mb-2 flex items-center gap-2 text-xs font-semibold text-zinc-200"
          >
            <svg
              className="h-3.5 w-3.5 text-zinc-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="18" height="14" x="3" y="5" rx="2" />
              <path d="M7 10h10" />
              <path d="M7 14h6" />
            </svg>
            <span>
              Short Message / Notes{" "}
              <span className="font-normal text-zinc-500">(Optional)</span>
            </span>
          </label>
          <textarea
            id="additionalNotes"
            name="additionalNotes"
            rows={4}
            value={formData.additionalNotes}
            onChange={handleChange}
            placeholder="Anything else you'd like to share with the hiring team..."
            className={`${inputBase} resize-y leading-relaxed`}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 border-t border-zinc-800 pt-5">
          <button
            type="button"
            onClick={handleClear}
            disabled={isSubmitting}
            className="cursor-pointer rounded-lg bg-sky-500/90 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Clear Form
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{isSubmitting ? "Submitting..." : "Submit Application"}</span>
            <svg
              className="h-4 w-4"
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
          </button>
        </div>
      </form>
    </div>
  );
};

export default JobApply;
