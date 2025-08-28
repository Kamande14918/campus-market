// lib/stripe.ts
import Stripe from "stripe";
type StripeApiVersion = "2025-08-27.basil";
const apiVersion: StripeApiVersion = "2025-08-27.basil";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion,
});
