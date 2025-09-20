'use client';

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Package, MapPin, Leaf, WheatOff, NutOff, Vegan } from 'lucide-react';
import type { FoodItem, DietaryTag } from '@/lib/data';

type FoodItemCardProps = {
  item: FoodItem;
  onClaim: (item: FoodItem) => void;
};

const tagIcons: Record<DietaryTag, React.ReactNode> = {
  'vegan': <Vegan className="h-3 w-3" />,
  'vegetarian': <Leaf className="h-3 w-3" />,
  'gluten-free': <WheatOff className="h-3 w-3" />,
  'nut-free': <NutOff className="h-3 w-3" />,
  'halal': <span className="text-xs font-bold">H</span>,
};

const tagLabels: Record<DietaryTag, string> = {
  'vegan': 'Vegan',
  'vegetarian': 'Vegetarian',
  'gluten-free': 'Gluten-Free',
  'nut-free': 'Nut-Free',
  'halal': 'Halal',
};


export function FoodItemCard({ item, onClaim }: FoodItemCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg h-full">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
              <CardTitle className="font-headline">{item.dishName}</CardTitle>
              <div className="text-sm text-muted-foreground flex items-center pt-1">
                <MapPin className="h-4 w-4 mr-1.5" />
                {item.restaurant.name}
              </div>
            </div>
             <Badge variant={item.category === 'Ready Meal' ? 'default' : 'secondary'} className="capitalize shrink-0">
                {item.category}
            </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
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
         {item.dietaryTags && item.dietaryTags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {item.dietaryTags.map(tag => (
              <Badge key={tag} variant="outline" className="flex items-center gap-1.5 font-normal">
                {tagIcons[tag]}
                <span>{tagLabels[tag]}</span>
              </Badge>
            ))}
          </div>
        )}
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
