import type { ClassSession, PricingPlan } from '../types';

export const pricingPlans: PricingPlan[] = [
  {
    id: 1,
    name: 'Starter',
    monthlyPrice: 1500,
    features: ['Gym floor access', 'Locker room', '1 group class / week'],
  },
  {
    id: 2,
    name: 'Pro',
    monthlyPrice: 2500,
    features: ['Everything in Starter', 'Unlimited classes', 'Personal diet plan'],
    popular: true,
  },
  {
    id: 3,
    name: 'Elite',
    monthlyPrice: 4000,
    features: [
      'Everything in Pro',
      'Personal trainer (8 sessions)',
      'Recovery zone access',
    ],
  },
];

export const classSchedule: ClassSession[] = [
  {
    id: 1,
    days: 'Saturday – Thursday',
    morning: '7 AM — Yoga & Mobility',
    evening: '6 PM — Strength Training',
  },
  {
    id: 2,
    days: 'Sunday / Tuesday',
    morning: '8 AM — HIIT Burn',
    evening: '7 PM — Cardio Blast',
  },
  {
    id: 3,
    days: 'Monday / Wednesday',
    morning: '7 AM — CrossFit Style WOD',
    evening: '6 PM — Zumba Fitness',
  },
  {
    id: 4,
    days: 'Friday',
    morning: '',
    evening: '',
    note: 'Open gym only — 4 PM to 9 PM',
  },
];
