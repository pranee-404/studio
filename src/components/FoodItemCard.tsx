'use client';

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, Package, MapPin } from 'lucide-react';
import type { FoodItem } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type FoodItemCardProps = {
  item: FoodItem;
  onClaim: (item: FoodItem) => void;
};

export function FoodItemCard({ item, onClaim }: FoodItemCardProps) {
  const placeholder = PlaceHolderImages.find((p) => p.id === item.imageId);

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg h-full">
      {placeholder && (
        <div className="relative w-full h-48">
          <Image
            src={placeholder.imageUrl}
            alt={placeholder.description}
            data-ai-hint={placeholder.imageHint}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline">{item.dishName}</CardTitle>
        <div className="text-sm text-muted-foreground flex items-center pt-1">
          <MapPin className="h-4 w-4 mr-1.5" />
          {item.restaurant.name}
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-2">
        <div className="flex items-center text-sm">
          <Package className="h-4 w-4 mr-2 text-muted-foreground" />
          <span>
            <span className="font-bold">{item.quantity}</span> available
          </span>
        </div>
        <div className="flex items-center text-sm text-destructive font-semibold">
          <Clock className="h-4 w-4 mr-2" />
          <span>Pickup by: {item.pickupDeadline}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full"
          onClick={() => onClaim(item)}
          disabled={item.quantity === 0}
        >
          {item.quantity > 0 ? 'Claim One' : 'All Claimed'}
        </Button>
      </CardFooter>
    </Card>
  );
}
