"use client";

export default function JobFilters({
  searchQuery,
  onSearchChange,
  selectedType,
  onTypeChange,
  selectedCategory,
  onCategoryChange,
  remoteOnly,
  onRemoteChange,
  jobTypes = [],
  categories = [],
}) {
  const controlBase =
    "h-11 w-full rounded-xl border border-white/[0.06] bg-[#1C1C20] text-sm text-zinc-100 placeholder-zinc-500 transition-colors focus:border-[#665DF5] focus:outline-none";

  return (
    <div className="rounded-2xl border border-white/[0.06] bg-[#111114] p-5 sm:p-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
        {/* Search Jobs */}
        <div className="md:col-span-5">
          <label
            htmlFor="job-search"
            className="mb-2 block text-xs font-medium text-zinc-400"
          >
            Search Jobs
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-zinc-500">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </span>
            <input
              id="job-search"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Title, company, or keywords..."
              className={`${controlBase} pr-4 pl-10`}
            />
          </div>
        </div>

        {/* Job Type */}
        <div className="md:col-span-3">
          <label
            htmlFor="job-type"
            className="mb-2 block text-xs font-medium text-zinc-400"
          >
            Job Type
          </label>
          <div className="relative">
            <select
              id="job-type"
              value={selectedType}
              onChange={(e) => onTypeChange(e.target.value)}
              className={`${controlBase} cursor-pointer appearance-none px-4 pr-10`}
            >
              <option value="all" className="bg-[#1C1C20] text-zinc-100">
                All Types
              </option>
              {jobTypes.map((type) => (
                <option
                  key={type}
                  value={type}
                  className="bg-[#1C1C20] text-zinc-100"
                >
                  {type}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-zinc-400">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </div>
        </div>

        {/* Category */}
        <div className="md:col-span-3">
          <label
            htmlFor="job-category"
            className="mb-2 block text-xs font-medium text-zinc-400"
          >
            Category
          </label>
          <div className="relative">
            <select
              id="job-category"
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              className={`${controlBase} cursor-pointer appearance-none px-4 pr-10`}
            >
              <option value="all" className="bg-[#1C1C20] text-zinc-100">
                All Categories
              </option>
              {categories.map((category) => (
                <option
                  key={category}
                  value={category}
                  className="bg-[#1C1C20] text-zinc-100"
                >
                  {category}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-zinc-400">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </div>
        </div>

        {/* Remote Checkbox */}
        <div className="flex h-11 items-center md:col-span-1 md:justify-end">
          <label
            htmlFor="job-remote"
            className="inline-flex cursor-pointer items-center gap-2.5 select-none"
          >
            <input
              id="job-remote"
              type="checkbox"
              checked={remoteOnly}
              onChange={(e) => onRemoteChange(e.target.checked)}
              className="h-4 w-4 cursor-pointer rounded border border-zinc-600 bg-[#1C1C20] accent-[#665DF5]"
            />
            <span className="text-sm font-medium text-zinc-200">Remote</span>
          </label>
        </div>
      </div>
    </div>
  );
}
