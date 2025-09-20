'use server';
/**
 * @fileOverview Extracts food data (dish names, quantities, pickup deadlines, dietary tags, and category) from a block of text using Genkit and Gemini.
 *
 * - extractFoodData - A function that takes a text input and returns structured food data.
 * - ExtractFoodDataInput - The input type for the extractFoodData function.
 * - ExtractFoodDataOutput - The return type for the extractFoodData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractFoodDataInputSchema = z.object({
  text: z.string().describe('A block of text describing the leftover food items, their quantities, and pickup deadlines.'),
});
export type ExtractFoodDataInput = z.infer<typeof ExtractFoodDataInputSchema>;

const ExtractFoodDataOutputSchema = z.array(
  z.object({
    dishName: z.string().describe('The name of the dish.'),
    quantity: z.number().describe('The quantity of the dish available.'),
    pickupDeadline: z.string().describe('The deadline for picking up the dish (e.g., "6:00 PM today", "tomorrow at noon").'),
    dietaryTags: z.array(z.enum(['vegan', 'vegetarian', 'gluten-free', 'nut-free', 'halal'])).describe('Any relevant dietary tags.'),
    category: z.enum(['Ready Meal', 'Raw Ingredient']).describe('The category of the food item.'),
  })
).describe('An array of food items extracted from the text.');
export type ExtractFoodDataOutput = z.infer<typeof ExtractFoodDataOutputSchema>;

export async function extractFoodData(input: ExtractFoodDataInput): Promise<ExtractFoodDataOutput> {
  return extractFoodDataFlow(input);
}

const extractFoodDataPrompt = ai.definePrompt({
  name: 'extractFoodDataPrompt',
  input: {schema: ExtractFoodDataInputSchema},
  output: {schema: ExtractFoodDataOutputSchema},
  prompt: `You are a helpful assistant that extracts structured data about leftover food items from restaurant descriptions.

  Given the following text:
  {{{text}}}

  Extract the dish name, quantity, and pickup deadline for each food item.
  Also, identify any applicable dietary tags from the following list: 'vegan', 'vegetarian', 'gluten-free', 'nut-free', 'halal'.
  Finally, categorize each item as either a 'Ready Meal' (fully prepared and ready to eat) or a 'Raw Ingredient' (like produce or uncooked items).

  The pickup deadline should be the exact text provided by the restaurant.
  Return the data as a JSON array of objects.
  If a quantity is not specified, assume it is 1.
`,
});

const extractFoodDataFlow = ai.defineFlow(
  {
    name: 'extractFoodDataFlow',
    inputSchema: ExtractFoodDataInputSchema,
    outputSchema: ExtractFoodDataOutputSchema,
  },
  async input => {
    const {output} = await extractFoodDataPrompt(input);
    return output!;
  }
);
