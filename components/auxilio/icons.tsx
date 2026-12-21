import {
  Activity,
  Axe,
  Brain,
  Bug,
  Clock,
  CloudFog,
  Droplets,
  Eye,
  Flame,
  HeartPulse,
  Mountain,
  PawPrint,
  Phone,
  Scissors,
  ShieldCheck,
  Snowflake,
  SprayCan,
  Sun,
  Thermometer,
  TriangleAlert,
  Warehouse,
  Waves,
  Wind,
  Zap,
  type LucideIcon,
} from 'lucide-react'

import type { IconKey } from './data'

export const ICONS: Record<IconKey, LucideIcon> = {
  shield: ShieldCheck,
  phone: Phone,
  heart: HeartPulse,
  airway: Wind,
  drop: Droplets,
  flame: Flame,
  head: Brain,
  wind: Wind,
  eye: Eye,
  zap: Zap,
  bug: Bug,
  sun: Sun,
  spray: SprayCan,
  machine: Axe,
  silo: Warehouse,
  brain: Brain,
  heat: Thermometer,
  scissors: Scissors,
  alert: TriangleAlert,
  clock: Clock,
  water: Waves,
  mountain: Mountain,
  snow: Snowflake,
  paw: PawPrint,
  gas: CloudFog,
}

export function ProtocolIcon({ name, className }: { name: IconKey; className?: string }) {
  const Icon = ICONS[name] ?? Activity
  return <Icon aria-hidden="true" strokeWidth={1.9} className={className} />
}
