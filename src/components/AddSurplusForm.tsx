'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  extractFoodData,
  type ExtractFoodDataOutput,
} from '@/ai/flows/extract-food-data-from-text';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Utensils, Clock, Package } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';

const formSchema = z.object({
  text: z
    .string()
    .min(20, { message: 'Please provide a more detailed description.' }),
});

type AddSurplusFormProps = {
  onAddItems: (items: ExtractFoodDataOutput) => void;
};

export function AddSurplusForm({ onAddItems }: AddSurplusFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [extractedData, setExtractedData] =
    useState<ExtractFoodDataOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      text: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setExtractedData(null);
    try {
      const result = await extractFoodData({ text: values.text });
      if (result && result.length > 0) {
        setExtractedData(result);
      } else {
        form.setError('text', {
          type: 'manual',
          message: 'Could not find any food items. Please check your description.',
        });
      }
    } catch (error) {
      console.error('Error extracting food data:', error);
      form.setError('text', {
        type: 'manual',
        message: 'Could not extract data. Please try rephrasing.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleConfirm = () => {
    if (extractedData) {
      onAddItems(extractedData);
    }
  };

  return (
    <>
      {!extractedData ? (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="text"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Surplus Food Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., We have 5 margarita pizzas left, pickup by 8pm. Also 3 portions of our special lasagna, available until 7pm."
                      className="min-h-[150px] resize-y"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Parse Food Data
            </Button>
          </form>
        </Form>
      ) : (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Extracted Items</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {extractedData.map((item, index) => (
                <div key={index} className="space-y-3">
                  <p className="font-semibold flex items-center gap-2">
                    <Utensils className="h-4 w-4 text-muted-foreground" />
                    {item.dishName}
                  </p>
                  <div className="text-sm text-muted-foreground grid grid-cols-2 gap-2 pl-6">
                    <p className="flex items-center gap-2">
                      <Package className="h-4 w-4" />
                      Quantity: {item.quantity}
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {item.pickupDeadline}
                    </p>
                  </div>
                  {index < extractedData.length - 1 && <Separator className="mt-4"/>}
                </div>
              ))}
            </CardContent>
          </Card>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => { setExtractedData(null); form.reset(); }}>
              Go Back
            </Button>
            <Button onClick={handleConfirm}>Add to List</Button>
          </div>
        </div>
      )}
    </>
  );
}
