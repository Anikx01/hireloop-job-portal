import "server-only";
import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const PLAN_PRICE_ID = {
  seeker_pro: "price_1UhOj90TD68nXp3aNcxrVQml",
  seeker_premium: "price_1UhQEe0TD68nXp3a83Otevo5",
  recruiter_growth: "",
  recruiter_enterprise: "",
};
