'use client';

import { Button } from '@/components/ui/button';
import { UtensilsCrossed, PlusCircle, QrCode } from 'lucide-react';
import { useRouter } from 'next/navigation';

type HeaderProps = {
  onAddSurplus: () => void;
  showAddSurplus: boolean;
  onScanClaim: () => void;
};

export function Header({ onAddSurplus, showAddSurplus, onScanClaim }: HeaderProps) {
  const router = useRouter();
  return (
    <header className="bg-card/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <UtensilsCrossed className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight font-headline">
            Flash Feasts
          </h1>
        </div>
        <div className="flex items-center gap-2">
          {showAddSurplus && (
            <>
              <Button onClick={onScanClaim} variant="outline">
                <QrCode className="mr-2 h-4 w-4" />
                Scan Claim
              </Button>
              <Button onClick={onAddSurplus}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Surplus
              </Button>
            </>
          )}
          <Button variant="outline" onClick={() => router.push('/')}>
            Log Out
          </Button>
        </div>
      </div>
    </header>
  );
}
