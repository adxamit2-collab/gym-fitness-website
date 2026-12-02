export interface PricingPlan {
  id: number;
  name: string;
  monthlyPrice: number;
  features: string[];
  popular?: boolean;
}

export interface ClassSession {
  id: number;
  days: string;
  morning: string;
  evening: string;
  /** When set, the row spans both class columns (e.g. open-gym-only days). */
  note?: string;
}

export type BmiCategory =
  | 'Underweight'
  | 'Healthy weight'
  | 'Overweight'
  | 'Obese';

export interface BmiResult {
  value: number;
  category: BmiCategory;
}
