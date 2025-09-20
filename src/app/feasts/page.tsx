'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { initialFoodItems, type FoodItem } from '@/lib/data';
import { haversineDistance } from '@/lib/geolocation';
import { useGeolocation } from '@/hooks/use-geolocation';

import { Header } from '@/components/Header';
import { FoodItemList } from '@/components/FoodItemList';
import { ClaimModal } from '@/components/ClaimModal';
import { AddSurplusForm } from '@/components/AddSurplusForm';
import { Button } from '@/components/ui/button';
import { Loader2, MapPin } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import type { ExtractFoodDataOutput } from '@/ai/flows/extract-food-data-from-text';

const SEARCH_RADIUS_KM = 2;

function FeastsPage() {
  const searchParams = useSearchParams();
  const userType = searchParams.get('userType') || 'finder';

  const [foodItems, setFoodItems] = useState<FoodItem[]>(initialFoodItems);
  const { coordinates, loading, error, getLocation } = useGeolocation();
  const [claimedItem, setClaimedItem] = useState<FoodItem | null>(null);
  const [isAddSurplusOpen, setIsAddSurplusOpen] = useState(false);
  const { toast } = useToast();

  const handleClaim = (itemToClaim: FoodItem) => {
    const itemInState = foodItems.find(item => item.id === itemToClaim.id);
    if (!itemInState || itemInState.quantity === 0) {
      toast({
        variant: "destructive",
        title: "Already Claimed",
        description: "Sorry, this item has already been claimed by someone else.",
      });
      return;
    }
    setFoodItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemToClaim.id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
    setClaimedItem(itemToClaim);
  };

  const handleAddSurplus = (newItems: ExtractFoodDataOutput) => {
    const newFoodItems: FoodItem[] = newItems.map((item, index) => ({
      ...item,
      id: `new-${Date.now()}-${index}`,
      imageId: 'vegan-burger',
      restaurant: {
        name: 'My Restaurant',
        latitude: coordinates?.latitude ?? 34.0522,
        longitude: coordinates?.longitude ?? -118.2437,
      },
    }));
    setFoodItems((prev) => [...newFoodItems, ...prev]);
    setIsAddSurplusOpen(false);
    toast({
      title: 'Success!',
      description: `${newItems.length} new item(s) have been added to the list.`,
    });
  };

  const filteredItems = useMemo(() => {
    if (userType === 'restaurant') {
      return foodItems.filter(item => item.restaurant.name === 'My Restaurant');
    }

    if (!coordinates) {
      return foodItems;
    }
    return foodItems.filter((item) => {
      if (!item.restaurant.latitude || !item.restaurant.longitude) return false;
      const distance = haversineDistance(coordinates, {
        latitude: item.restaurant.latitude,
        longitude: item.restaurant.longitude,
      });
      return distance <= SEARCH_RADIUS_KM;
    });
  }, [foodItems, coordinates, userType]);
  
  const pageConfig = {
    finder: {
      title: 'Available Now',
      description: coordinates
        ? `Showing feasts within ${SEARCH_RADIUS_KM}km of your location.`
        : 'Delicious surplus food waiting for you.',
    },
    restaurant: {
      title: 'Your Surplus Listings',
      description: 'Manage the surplus food items you have listed.',
    }
  }
  
  const { title, description } = pageConfig[userType as keyof typeof pageConfig];


  return (
    <div className="min-h-screen flex flex-col">
      <Header
        showAddSurplus={userType === 'restaurant'}
        onAddSurplus={() => setIsAddSurplusOpen(true)}
      />
      <main className="flex-grow container mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight font-headline">
              {title}
            </h2>
            <p className="text-muted-foreground">
              {description}
            </p>
          </div>
          {userType === 'finder' && (
            <Button onClick={getLocation} disabled={loading} size="lg">
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <MapPin className="mr-2 h-4 w-4" />
              )}
              {coordinates ? 'Refresh Location' : 'Find Food Near Me'}
            </Button>
          )}
        </div>

        {error && userType === 'finder' && (
          <p className="text-center text-destructive mb-4">
            Error getting location: {error.message}. Please enable location services.
          </p>
        )}

        <FoodItemList items={filteredItems} onClaim={handleClaim} />
      </main>

      <ClaimModal
        item={claimedItem}
        isOpen={!!claimedItem}
        onOpenChange={(isOpen) => !isOpen && setClaimedItem(null)}
      />

      <Dialog open={isAddSurplusOpen} onOpenChange={setIsAddSurplusOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Surplus Food</DialogTitle>
            <DialogDescription>
              Paste in the text from your restaurant to automatically parse and
              list your surplus items.
            </DialogDescription>
          </DialogHeader>
          <AddSurplusForm onAddItems={handleAddSurplus} />
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function Feasts() {
  return (
    <Suspense>
      <FeastsPage />
    </Suspense>
  )
}
