import { serverFetch } from "../core/server";

export const getApplicationsByApplicant = async (applicantId) => {
  if (!applicantId) return [];
  const data = await serverFetch(
    `/api/applications?applicantId=${encodeURIComponent(applicantId)}`,
  );
  return Array.isArray(data) ? data : [];
};
