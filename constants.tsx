
import { SubscriptionPlan } from './types';

export const APP_NAME = "BarberFlow";

// PRODUCTION STRIPE KEYS (To be set in Vercel Environment Variables)
export const STRIPE_CONFIG = {
  publishableKey: "pk_live_...", // process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  plans: {
    [SubscriptionPlan.STARTER]: "price_starter_id",
    [SubscriptionPlan.PRO]: "price_pro_id",
    [SubscriptionPlan.PREMIUM]: "price_premium_id",
  }
};

export const PLANS = {
  [SubscriptionPlan.STARTER]: {
    name: "Starter",
    price: 29,
    features: ["1 Barbeiro", "Até 100 agendamentos/mês", "Dashboard Básico", "Pagamentos Pix/Cartão"],
    maxBarbers: 1,
  },
  [SubscriptionPlan.PRO]: {
    name: "Pro",
    price: 79,
    features: ["Até 5 Barbeiros", "Agendamentos Ilimitados", "Relatórios Financeiros", "Customização de Link"],
    maxBarbers: 5,
  },
  [SubscriptionPlan.PREMIUM]: {
    name: "Premium",
    price: 149,
    features: ["Barbeiros Ilimitados", "Relatórios Enterprise", "Suporte Prioritário", "Webhooks & API"],
    maxBarbers: Infinity,
  }
};

export const FEES = {
  PLATFORM_PERCENT: 2.5,
  PIX_FIXED: 0.99,
  CARD_PERCENT: 3.99,
};

export const DEPLOY_CHECKLIST = [
  "Configure STRIPE_SECRET_KEY in Vercel",
  "Set STRIPE_WEBHOOK_SECRET for events",
  "Enable Stripe Connect for Split Payments",
  "Configure Production Database (PostgreSQL)",
  "Set NEXT_PUBLIC_URL to your production domain"
];
