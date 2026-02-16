"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { DiveListItem } from "@/models/dive-list-item";
import { useEffect } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

type Props = {
  dives: DiveListItem[];
  selectedDiveId: string | null;
  onSelectDive: (id: string) => void;
};

function FlyToSelectedDive({
  dives,
  selectedDiveId,
}: {
  dives: DiveListItem[];
  selectedDiveId: string | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (!selectedDiveId) return;

    const dive = dives.find((d) => d.id === selectedDiveId);
    if (!dive) return;

    map.flyTo([dive.coordinates.latitude, dive.coordinates.longitude], 8, {
      duration: 0.8,
    });
  }, [selectedDiveId, dives, map]);

  return null;
}

export default function DivesMap({
  dives,
  selectedDiveId,
  onSelectDive,
}: Props) {
  if (dives.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-gray-500">
        No dive locations available
      </div>
    );
  }

  const initialCenter = [
    dives[0].coordinates.latitude,
    dives[0].coordinates.longitude,
  ] as [number, number];

  return (
    <MapContainer
      center={initialCenter}
      zoom={4}
      className="h-full w-full"
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <FlyToSelectedDive dives={dives} selectedDiveId={selectedDiveId} />

      {dives.map((dive) => (
        <Marker
          key={dive.id}
          position={[dive.coordinates.latitude, dive.coordinates.longitude]}
          eventHandlers={{
            click: () => onSelectDive(dive.id),
          }}
        >
          <Popup>
            <div className="space-y-1">
              <p className="font-semibold">{dive.title}</p>
              <p className="text-xs text-gray-600">{dive.location}</p>
              <p className="text-xs">
                Depth: {dive.maxDepth}m · {dive.duration} min
              </p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
