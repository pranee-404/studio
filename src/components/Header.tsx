'use client';

import { Button } from '@/components/ui/button';
import { UtensilsCrossed, PlusCircle } from 'lucide-react';

type HeaderProps = {
  onAddSurplus: () => void;
};

export function Header({ onAddSurplus }: HeaderProps) {
  return (
    <header className="bg-card/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <UtensilsCrossed className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight font-headline">
            Flash Feasts
          </h1>
        </div>
        <Button onClick={onAddSurplus}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Surplus
        </Button>
      </div>
    </header>
  );
}
