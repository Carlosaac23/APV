import { HeartPulse, ShieldCheck, Stethoscope } from 'lucide-react';

interface Feature {
  icon: typeof HeartPulse;
  title: string;
  description: string;
}

export const features: Feature[] = [
  {
    icon: HeartPulse,
    title: 'Patient records that stay organized',
    description:
      'Keep every visit, symptom, treatment, and reminder in one place so nothing gets lost between appointments.',
  },
  {
    icon: ShieldCheck,
    title: 'A calmer workflow for your practice',
    description:
      'Reduce back-and-forth and track what matters faster, whether you are seeing five pets a day or fifty.',
  },
  {
    icon: Stethoscope,
    title: 'Built for veterinarians',
    description:
      'Designed around daily clinical work, with a simple interface that helps you focus on patients instead of paperwork.',
  },
];

export const highlights: string[] = [
  'Create and review patient histories in seconds',
  'Track important follow-ups and appointments',
  'Give your clinic a cleaner and more reliable workflow',
];
