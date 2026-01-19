
export enum UserRole {
  ADMIN = 'ADMIN',
  OWNER = 'OWNER',
  BARBER = 'BARBER',
  CLIENT = 'CLIENT'
}

export enum SubscriptionPlan {
  STARTER = 'STARTER',
  PRO = 'PRO',
  PREMIUM = 'PREMIUM'
}

export enum SubscriptionStatus {
  ACTIVE = 'ACTIVE',
  PAST_DUE = 'PAST_DUE',
  CANCELED = 'CANCELED',
  INCOMPLETE = 'INCOMPLETE',
  UNPAID = 'UNPAID'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  shopId?: string;
  avatar?: string;
  commissionRate?: number; 
  pixKey?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalSpent: number;
  lastVisit: string;
  visitCount: number;
  notes?: string;
  tags?: string[];
}

export interface Barbershop {
  id: string;
  name: string;
  slug: string; 
  ownerId: string;
  subscriptionPlan: SubscriptionPlan;
  subscriptionStatus: SubscriptionStatus;
  stripeAccountId?: string;
  stripeSubscriptionId?: string;
  address: string;
  latitude?: number;
  longitude?: number;
  phone: string;
  logo?: string;
  balance: number;
}

export interface Service {
  id: string;
  shopId: string;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
  category?: 'CORTE' | 'BARBA' | 'QUIMICA' | 'ESTETICA';
}

export interface Appointment {
  id: string;
  shopId: string;
  serviceId: string;
  barberId: string;
  clientId: string;
  clientName: string;
  date: string; 
  time: string;
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';
  totalPrice: number;
  paymentStatus: 'PENDING' | 'PAID' | 'REFUNDED';
  paymentMethod: 'PIX' | 'CARD';
}
