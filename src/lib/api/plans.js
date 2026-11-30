import { serverFetch } from "../core/server";

export const getPlanById = async (planId) => {
  if (!planId) return null;
  return serverFetch(`/api/plans?plan_id=${encodeURIComponent(planId)}`);
};
