import type { Metadata } from 'next';
import RulesScreen from '@/components/directions/RulesScreen';

export const metadata: Metadata = {
  title: "Field Day '26 — Rules",
  description: 'How every Field Day 2026 game is played and scored.',
};

export default function DirectionsPage() {
  return <RulesScreen />;
}
