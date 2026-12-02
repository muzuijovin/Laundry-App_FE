'use client';

import dynamic from 'next/dynamic';
import type { LocationPickerProps } from './LocationPickerMap';

const LocationPickerMap = dynamic(() => import('./LocationPickerMap'), {
  ssr: false,
  loading: () => <div className="skeleton h-80 w-full rounded-2xl" />,
});

export default function LocationPicker(props: LocationPickerProps) {
  return (
    <div className="mt-4 isolate">
      <LocationPickerMap {...props} />
    </div>
  );
}
