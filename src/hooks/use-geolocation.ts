'use client';

import { useState, useCallback } from 'react';
import type { Coordinates } from '@/lib/geolocation';

type GeolocationState = {
  loading: boolean;
  coordinates: Coordinates | null;
  error: GeolocationPositionError | Error | null;
};

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    loading: false,
    coordinates: null,
    error: null,
  });

  const getLocation = useCallback(() => {
    if (typeof window === 'undefined' || !navigator.geolocation) {
      setState((s) => ({
        ...s,
        error: new Error('Geolocation is not supported by your browser.'),
      }));
      return;
    }

    setState({ loading: true, coordinates: null, error: null });

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          loading: false,
          coordinates: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          },
          error: null,
        });
      },
      (error) => {
        setState({
          loading: false,
          coordinates: null,
          error: error,
        });
      }
    );
  }, []);

  return { ...state, getLocation };
}
