'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { QrCode, CheckCircle, XCircle } from 'lucide-react';

const formSchema = z.object({
  claimId: z.string().min(5, { message: 'Please enter a valid Claim ID.' }),
});

type ScanClaimModalProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onVerifyClaim: (claimId: string) => boolean;
};

export function ScanClaimModal({ isOpen, onOpenChange, onVerifyClaim }: ScanClaimModalProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      claimId: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const isValid = onVerifyClaim(values.claimId);
    if (isValid) {
      toast({
        title: 'Claim Verified!',
        description: `Claim ID ${values.claimId} is valid. You can hand over the item.`,
        className: 'bg-green-100 dark:bg-green-900 border-green-400 dark:border-green-600',
      });
      form.reset();
      onOpenChange(false);
    } else {
      toast({
        variant: 'destructive',
        title: 'Invalid Claim',
        description: `Claim ID ${values.claimId} was not found or is invalid.`,
      });
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <QrCode />
            Verify Customer Claim
          </DialogTitle>
          <DialogDescription>
            Enter the Claim ID from the customer's QR code screen to verify
            their pickup.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
            <FormField
              control={form.control}
              name="claimId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Claim ID</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., lq7a1b2c3" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              Verify Claim
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
