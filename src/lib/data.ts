export type DietaryTag = 'vegan' | 'vegetarian' | 'gluten-free' | 'nut-free' | 'halal';

export type FoodItem = {
  id: string;
  dishName: string;
  quantity: number;
  pickupDeadline: string;
  imageId: string;
  restaurant: {
    name: string;
    latitude: number;
    longitude: number;
  };
  dietaryTags?: DietaryTag[];
};

export const initialFoodItems: FoodItem[] = [
  {
    id: '1',
    dishName: 'Margherita Pizza',
    quantity: 3,
    pickupDeadline: '8:00 PM today',
    imageId: 'pizza',
    restaurant: {
      name: 'Pizza Palace',
      latitude: 34.0522,
      longitude: -118.2437,
    },
    dietaryTags: ['vegetarian'],
  },
  {
    id: '2',
    dishName: 'Chicken Burrito Bowl',
    quantity: 5,
    pickupDeadline: '9:00 PM today',
    imageId: 'burrito',
    restaurant: {
      name: 'Burrito Bonanza',
      latitude: 34.055,
      longitude: -118.245,
    },
    dietaryTags: ['halal'],
  },
  {
    id: '3',
    dishName: 'Pad Thai',
    quantity: 2,
    pickupDeadline: '7:30 PM today',
    imageId: 'pad-thai',
    restaurant: {
      name: 'Thai Orchid',
      latitude: 34.05,
      longitude: -118.25,
    },
     dietaryTags: ['nut-free'],
  },
  {
    id: '4',
    dishName: 'Croissants',
    quantity: 10,
    pickupDeadline: 'tomorrow at 10:00 AM',
    imageId: 'croissants',
    restaurant: {
      name: 'Le Croissant Dore',
      latitude: 48.8566,
      longitude: 2.3522,
    },
    dietaryTags: ['vegetarian'],
  },
  {
    id: '5',
    dishName: 'Vegan Burger',
    quantity: 4,
    pickupDeadline: '8:30 PM today',
    imageId: 'vegan-burger',
    restaurant: {
      name: 'Green Bites',
      latitude: 34.053,
      longitude: -118.24,
    },
    dietaryTags: ['vegan', 'vegetarian'],
  },
];
