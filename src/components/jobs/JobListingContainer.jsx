"use client";

import { useMemo, useState } from "react";
import JobCard from "./JobCard";
import JobFilters from "./JobFilters";

const DEFAULT_JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"];

const DEFAULT_CATEGORIES = [
  "Engineering & Tech",
  "AI & Machine Learning",
  "Product Management",
  "UI/UX Design",
  "Data & Analytics",
  "Marketing & Growth",
  "Sales & Business",
  "Operations & HR",
];

export default function JobListingContainer({ jobs = [] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [remoteOnly, setRemoteOnly] = useState(false);

  // Combine default options with any extra values found in MongoDB
  const jobTypes = useMemo(() => {
    const map = new Map();
    DEFAULT_JOB_TYPES.forEach((t) => map.set(t.toLowerCase(), t));
    jobs.forEach((job) => {
      if (job.jobType && !map.has(job.jobType.toLowerCase())) {
        map.set(job.jobType.toLowerCase(), job.jobType);
      }
    });
    return Array.from(map.values());
  }, [jobs]);

  const categories = useMemo(() => {
    const map = new Map();
    DEFAULT_CATEGORIES.forEach((c) => map.set(c.toLowerCase(), c));
    jobs.forEach((job) => {
      const cat = job.category || job.jobCategory;
      if (cat && !map.has(cat.toLowerCase())) {
        map.set(cat.toLowerCase(), cat);
      }
    });
    return Array.from(map.values());
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return jobs.filter((job) => {
      const title = (job.title || job.jobTitle || "").toLowerCase();
      const company = (job.companyName || "").toLowerCase();
      const location = (job.location || "").toLowerCase();
      const requirements = (job.requirements || "").toLowerCase();
      const responsibilities = (job.responsibilities || "").toLowerCase();
      const type = (job.jobType || "").toLowerCase();
      const category = (job.category || job.jobCategory || "").toLowerCase();

      const matchesSearch =
        !query ||
        title.includes(query) ||
        company.includes(query) ||
        location.includes(query) ||
        requirements.includes(query) ||
        responsibilities.includes(query);

      const matchesType =
        selectedType === "all" || type === selectedType.toLowerCase();

      const matchesCategory =
        selectedCategory === "all" ||
        category === selectedCategory.toLowerCase();

      const matchesRemote = !remoteOnly || Boolean(job.isRemote);

      return matchesSearch && matchesType && matchesCategory && matchesRemote;
    });
  }, [jobs, searchQuery, selectedType, selectedCategory, remoteOnly]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedType !== "all" ||
    selectedCategory !== "all" ||
    remoteOnly;

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedType("all");
    setSelectedCategory("all");
    setRemoteOnly(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Open Positions
        </h1>
        <p className="mt-1.5 text-sm text-zinc-400">
          Discover your next engineering challenge.
        </p>
      </div>

      {/* Filter Bar */}
      <JobFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        remoteOnly={remoteOnly}
        onRemoteChange={setRemoteOnly}
        jobTypes={jobTypes}
        categories={categories}
      />

      {/* Result Count & Clear Filters */}
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs text-zinc-400 sm:text-sm">
          Showing {filteredJobs.length}{" "}
          {filteredJobs.length === 1 ? "position" : "positions"}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="cursor-pointer text-xs font-medium text-[#8B85FF] transition-colors hover:text-[#A8A3FF]"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Job Cards Grid or Empty Filter State */}
      {filteredJobs.length === 0 ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center rounded-2xl border border-white/[0.06] bg-[#141416] px-6 py-16 text-center">
          <h2 className="text-lg font-semibold text-white">
            No matching positions found
          </h2>
          <p className="mt-2 max-w-md text-sm text-zinc-400">
            Try adjusting your search keywords, job type, category, or remote
            filter.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 cursor-pointer rounded-xl bg-[#665DF5] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#584EE8]"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
