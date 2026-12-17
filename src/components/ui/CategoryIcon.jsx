import { Plane, TrainFront, UtensilsCrossed, BedDouble, Users, LifeBuoy, BookOpen } from 'lucide-react';

const ICONS = { plane: Plane, train: TrainFront, utensils: UtensilsCrossed, bed: BedDouble, users: Users, 'life-buoy': LifeBuoy };

export default function CategoryIcon({ name, size = 20 }) {
  const Icon = ICONS[name] || BookOpen;
  return <Icon size={size} aria-hidden="true" />;
}
