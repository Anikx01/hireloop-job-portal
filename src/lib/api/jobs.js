import { serverFetch } from "../core/server";

export const getJobs = async () => {
  const data = await serverFetch("/api/jobs");
  return Array.isArray(data) ? data : [];
};

export const getJobById = async (id) => {
  if (!id) return null;
  try {
    return await serverFetch(`/api/jobs/${encodeURIComponent(id)}`);
  } catch {
    return null;
  }
};

export const getCompanyJobs = async (companyId, status = "active") => {
  if (!companyId) return [];
  const query = new URLSearchParams({ companyId });
  if (status) query.set("status", status);

  const data = await serverFetch(`/api/jobs?${query.toString()}`);
  return Array.isArray(data) ? data : [];
};
