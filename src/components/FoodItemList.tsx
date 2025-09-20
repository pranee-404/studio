'use client';

import { FoodItemCard } from './FoodItemCard';
import type { FoodItem } from '@/lib/data';

type FoodItemListProps = {
  items: FoodItem[];
  onClaim: (item: FoodItem) => void;
};

export function FoodItemList({ items, onClaim }: FoodItemListProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-lg text-muted-foreground">No feasts found.</p>
        <p className="text-sm text-muted-foreground">Try expanding your search or check back later.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in-50 duration-500">
      {items.map((item) => (
        <FoodItemCard key={item.id} item={item} onClaim={onClaim} />
      ))}
    </div>
  );
}
