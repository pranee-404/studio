export type DietaryTag = 'vegan' | 'vegetarian' | 'gluten-free' | 'nut-free' | 'halal';
export type ItemCategory = 'Ready Meal' | 'Raw Ingredient';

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
  category: ItemCategory;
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
    category: 'Ready Meal',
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
    category: 'Ready Meal',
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
     category: 'Ready Meal',
  },
  {
    id: '4',
    dishName: 'Croissants',
    quantity: 10,
    pickupDeadline: 'tomorrow at 10:00 AM',
    imageId: 'croissants',
    restaurant: {
      name: 'Le Croissant Dore',
      latitude: 34.051,
      longitude: -118.248,
    },
    dietaryTags: ['vegetarian'],
    category: 'Ready Meal',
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
    category: 'Ready Meal',
  },
  {
    id: '6',
    dishName: 'Gluten-Free Brownie',
    quantity: 6,
    pickupDeadline: '6:00 PM today',
    imageId: 'brownie',
    restaurant: {
      name: 'Sweet Treats',
      latitude: 34.054,
      longitude: -118.242,
    },
    dietaryTags: ['gluten-free', 'vegetarian'],
    category: 'Ready Meal',
  },
  {
    id: '7',
    dishName: 'Falafel Wrap',
    quantity: 8,
    pickupDeadline: '10:00 PM today',
    imageId: 'falafel-wrap',
    restaurant: {
      name: 'Mediterranean Magic',
      latitude: 34.056,
      longitude: -118.241,
    },
    dietaryTags: ['vegan', 'vegetarian', 'halal'],
    category: 'Ready Meal',
  },
  {
    id: '8',
    dishName: 'Salmon Salad',
    quantity: 3,
    pickupDeadline: '8:00 PM today',
    imageId: 'salmon-salad',
    restaurant: {
      name: 'The Fresh Catch',
      latitude: 34.049,
      longitude: -118.246,
    },
    dietaryTags: ['gluten-free'],
    category: 'Ready Meal',
  },
  {
    id: '9',
    dishName: 'Beef Pho',
    quantity: 4,
    pickupDeadline: '9:30 PM today',
    imageId: 'pho',
    restaurant: {
      name: 'Pho King',
      latitude: 34.057,
      longitude: -118.249,
    },
    dietaryTags: [],
    category: 'Ready Meal',
  },
  {
    id: '10',
    dishName: 'Almond Croissant',
    quantity: 5,
    pickupDeadline: 'tomorrow at 11:00 AM',
    imageId: 'almond-croissant',
    restaurant: {
      name: 'Le Croissant Dore',
      latitude: 34.051,
      longitude: -118.248,
    },
    dietaryTags: ['vegetarian'],
    category: 'Ready Meal',
  },
  {
    id: '11',
    dishName: 'Lentil Soup',
    quantity: 7,
    pickupDeadline: '7:00 PM today',
    imageId: 'lentil-soup',
    restaurant: {
      name: 'Green Bites',
      latitude: 34.053,
      longitude: -118.24,
    },
    dietaryTags: ['vegan', 'vegetarian', 'gluten-free'],
    category: 'Ready Meal',
  },
  {
    id: '12',
    dishName: 'Paneer Tikka Masala',
    quantity: 3,
    pickupDeadline: '9:00 PM today',
    imageId: 'paneer-tikka',
    restaurant: {
      name: 'Curry House',
      latitude: 34.058,
      longitude: -118.239,
    },
    dietaryTags: ['vegetarian', 'gluten-free'],
    category: 'Ready Meal',
  },
];
