'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode.react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import type { FoodItem } from '@/lib/data';
import { Skeleton } from './ui/skeleton';

type ClaimModalProps = {
  item: FoodItem | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export function ClaimModal({ item, isOpen, onOpenChange }: ClaimModalProps) {
  const [claimId, setClaimId] = useState<string | null>(null);

  useEffect(() => {
    if (item && isOpen) {
      // Generate a more unique ID
      const uniqueId = Date.now().toString(36) + Math.random().toString(36).substring(2, 7);
      setClaimId(uniqueId);
    } else {
      setClaimId(null);
    }
  }, [item, isOpen]);
  
  if (!item) return null;

  const qrValue = claimId ? JSON.stringify({
    claimId: claimId,
    dishName: item.dishName,
    restaurant: item.restaurant.name,
    itemId: item.id,
  }) : '';

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-headline">Item Claimed!</DialogTitle>
          <DialogDescription className="text-center">
            Show this QR code at {item.restaurant.name} to pick up your{' '}
            {item.dishName}.
          </DialogDescription>
        </DialogHeader>
        <div className="my-4 flex justify-center bg-white p-4 rounded-lg aspect-square items-center">
          {qrValue ? (
             <QRCode value={qrValue} size={256} style={{ height: "auto", maxWidth: "100%", width: "100%" }} />
          ) : (
            <Skeleton className="w-full h-full" />
          )}
        </div>
        <div className="text-center text-xs text-muted-foreground break-all">
            Claim ID: {claimId || '...'}
        </div>
      </DialogContent>
    </Dialog>
  );
}
