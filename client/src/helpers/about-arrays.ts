import { HeartHandshake, Users, Sparkles } from 'lucide-react';

interface Value {
  icon: typeof HeartHandshake;
  title: string;
  description: string;
}

export const values: Value[] = [
  {
    icon: HeartHandshake,
    title: 'Care first',
    description:
      'Technology should support compassionate care, not distract from it. APV is built to make care feel smoother for both teams and pet owners.',
  },
  {
    icon: Users,
    title: 'Made for real clinics',
    description:
      'The goal is practical help: fewer messy notes, fewer missed details, and a workflow that matches how veterinary teams actually work.',
  },
  {
    icon: Sparkles,
    title: 'Simple by design',
    description:
      'Clean interfaces reduce friction. Every screen should feel clear enough to use quickly during a busy day.',
  },
];

interface Number {
  value: string;
  label: string;
}

export const numbers: Number[] = [
  { value: '1 place', label: 'for patient details, history, and follow-ups' },
  { value: 'Less chaos', label: 'during busy schedules and handoffs' },
  { value: 'More focus', label: 'on care instead of admin friction' },
];
