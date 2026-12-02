'use client';

import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { useEffect } from 'react';
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import type { StaticImageData } from 'next/image';

export type LocationPickerProps = {
  latitude?: number;
  longitude?: number;
  onChange: (latitude: number, longitude: number) => void;
};

const defaultCenter: [number, number] = [-6.1754, 106.8272];

const toUrl = (image: string | StaticImageData) =>
  typeof image === 'string' ? image : image.src;

const pinIcon = L.icon({
  iconUrl: toUrl(markerIcon),
  iconRetinaUrl: toUrl(markerIcon2x),
  shadowUrl: toUrl(markerShadow),
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  shadowSize: [41, 41],
});

const round = (value: number) => Number(value.toFixed(7));

function ClickHandler({ onChange }: Pick<LocationPickerProps, 'onChange'>) {
  useMapEvents({
    click(event) {
      const { lat, lng } = event.latlng.wrap();
      onChange(round(lat), round(lng));
    },
  });

  return null;
}

function Recenter({ position }: { position: [number, number] }) {
  const map = useMap();
  const [lat, lng] = position;

  useEffect(() => {
    map.setView([lat, lng]);
  }, [map, lat, lng]);

  return null;
}

export default function LocationPickerMap({
  latitude,
  longitude,
  onChange,
}: LocationPickerProps) {
  const position: [number, number] | null =
    latitude !== undefined && longitude !== undefined
      ? [latitude, longitude]
      : null;

  return (
    <>
      <MapContainer
        center={position ?? defaultCenter}
        zoom={13}
        className="h-80 w-full rounded-2xl"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ClickHandler onChange={onChange} />
        {position && (
          <>
            <Marker
              position={position}
              icon={pinIcon}
              draggable
              eventHandlers={{
                dragend(event) {
                  const { lat, lng } = (event.target as L.Marker)
                    .getLatLng()
                    .wrap();
                  onChange(round(lat), round(lng));
                },
              }}
            />
            <Recenter position={position} />
          </>
        )}
      </MapContainer>
    </>
  );
}
