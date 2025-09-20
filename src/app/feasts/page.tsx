'use client';

import { useState, useMemo, Suspense, useEffect, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { initialFoodItems, type FoodItem, type DietaryTag } from '@/lib/data';
import { haversineDistance } from '@/lib/geolocation';
import { useGeolocation } from '@/hooks/use-geolocation';

import { Header } from '@/components/Header';
import { FoodItemList } from '@/components/FoodItemList';
import { ClaimModal } from '@/components/ClaimModal';
import { AddSurplusForm } from '@/components/AddSurplusForm';
import { ScanClaimModal } from '@/components/ScanClaimModal';
import { RestaurantDashboard } from '@/components/RestaurantDashboard';
import { Button } from '@/components/ui/button';
import { Loader2, MapPin, Filter, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import type { ExtractFoodDataOutput } from '@/ai/flows/extract-food-data-from-text';

const SEARCH_RADIUS_KM = 2;

const dietaryTags: { id: DietaryTag; label: string }[] = [
    { id: 'vegan', label: 'Vegan' },
    { id: 'vegetarian', label: 'Vegetarian' },
    { id: 'gluten-free', label: 'Gluten-Free' },
    { id: 'nut-free', label: 'Nut-Free' },
    { id: 'halal', label: 'Halal' },
];

function FeastsPage() {
  const searchParams = useSearchParams();
  const userType = searchParams.get('userType') || 'finder';

  const [foodItems, setFoodItems] = useState<FoodItem[]>(initialFoodItems);
  const { coordinates, loading, error, getLocation } = useGeolocation();
  const [claimedItem, setClaimedItem] = useState<FoodItem | null>(null);
  const [isAddSurplusOpen, setIsAddSurplusOpen] = useState(false);
  const [isScanClaimOpen, setIsScanClaimOpen] = useState(false);
  const [claimedItemIds, setClaimedItemIds] = useState<Set<string>>(new Set());

  const { toast } = useToast();
  const [activeFilters, setActiveFilters] = useState<Set<DietaryTag>>(new Set());

  useEffect(() => {
    if (userType === 'finder') {
      getLocation();
    }
  }, [userType, getLocation]);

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
    // For the purpose of the prototype, we add a claim ID to our "database"
    const newClaimId = Date.now().toString(36) + Math.random().toString(36).substring(2, 7);
    setClaimedItemIds(prev => new Set(prev).add(newClaimId));
    
    setClaimedItem(itemToClaim);
  };

  const handleAddSurplus = (newItems: ExtractFoodDataOutput) => {
    const restaurantCoords = {
        latitude: 34.0522,
        longitude: -118.2437,
    };
    if (coordinates) {
        restaurantCoords.latitude = coordinates.latitude;
        restaurantCoords.longitude = coordinates.longitude;
    }
    const newFoodItems: FoodItem[] = newItems.map((item, index) => ({
      ...item,
      id: `new-${Date.now()}-${index}`,
      imageId: 'vegan-burger', // default image for now
      restaurant: {
        name: 'My Restaurant',
        latitude: restaurantCoords.latitude,
        longitude: restaurantCoords.longitude,
      },
    }));
    setFoodItems((prev) => [...newFoodItems, ...prev]);
    setIsAddSurplusOpen(false);
    toast({
      title: 'Success!',
      description: `${newItems.length} new item(s) have been added to the list.`,
    });
  };
  
  const handleFilterChange = (tag: DietaryTag) => {
    setActiveFilters(prev => {
      const newFilters = new Set(prev);
      if (newFilters.has(tag)) {
        newFilters.delete(tag);
      } else {
        newFilters.add(tag);
      }
      return newFilters;
    });
  };

  const handleVerifyClaim = (claimId: string): boolean => {
    // This is a mock verification. In a real app, you'd check a database.
    // For this prototype, we don't have a direct link between a claimId
    // and a food item, so we just check if the claimId was generated.
    // A real implementation would also remove the claim from the database here.
    return claimedItemIds.has(claimId);
  };

  const filteredItems = useMemo(() => {
    let items = foodItems;

    if (userType === 'restaurant') {
      return items.filter(item => item.restaurant.name === 'My Restaurant');
    }

    if (coordinates) {
      items = items.filter((item) => {
        if (!item.restaurant.latitude || !item.restaurant.longitude) return false;
        const distance = haversineDistance(coordinates, {
          latitude: item.restaurant.latitude,
          longitude: item.restaurant.longitude,
        });
        return distance <= SEARCH_RADIUS_KM;
      });
    }

    if (activeFilters.size > 0) {
      items = items.filter(item => 
        Array.from(activeFilters).every(filterTag => item.dietaryTags?.includes(filterTag))
      );
    }
    
    return items;
  }, [foodItems, coordinates, userType, activeFilters]);
  
  const pageConfig = {
    finder: {
      title: 'Available Now',
      description: coordinates
        ? `Showing feasts within ${SEARCH_RADIUS_KM}km of your location.`
        : 'Getting your location to find nearby feasts...',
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
        onScanClaim={() => setIsScanClaimOpen(true)}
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
             <div className="flex items-center gap-2">
              <Button onClick={getLocation} disabled={loading} size="lg" variant="outline">
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <MapPin className="mr-2 h-4 w-4" />
                )}
                {coordinates ? 'Refresh Location' : 'Use My Location'}
              </Button>
            </div>
          )}
        </div>

        {userType === 'restaurant' && <RestaurantDashboard />}

        {userType === 'finder' && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Filter className="h-5 w-5"/> Filter by Dietary Needs</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-x-6 gap-y-4">
              {dietaryTags.map(tag => (
                <div key={tag.id} className="flex items-center space-x-2">
                  <Checkbox 
                    id={tag.id} 
                    onCheckedChange={() => handleFilterChange(tag.id)}
                    checked={activeFilters.has(tag.id)}
                  />
                  <Label htmlFor={tag.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    {tag.label}
                  </Label>
                </div>
              ))}
               {activeFilters.size > 0 && (
                <Button variant="ghost" size="sm" onClick={() => setActiveFilters(new Set())}>
                  <X className="mr-2 h-4 w-4" />
                  Clear Filters
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {error && userType === 'finder' && (
          <p className="text-center text-destructive mb-4">
            Error getting location: {error.message}. Please enable location services.
          </p>
        )}

        <FoodItemList items={filteredItems} onClaim={handleClaim} isFiltered={activeFilters.size > 0} />
      </main>

      <ClaimModal
        item={claimedItem}
        isOpen={!!claimedItem}
        onOpenChange={(isOpen) => !isOpen && setClaimedItem(null)}
      />
      
      <ScanClaimModal 
        isOpen={isScanClaimOpen}
        onOpenChange={setIsScanClaimOpen}
        onVerifyClaim={handleVerifyClaim}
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
