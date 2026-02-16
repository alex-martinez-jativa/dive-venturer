"use client";

import { DiveListItem as DiveListItemType } from "@/models/dive-list-item";
import DiveListItem from "./DiveListItem";

type Props = {
  dives: DiveListItemType[];
  selectedDiveId: string | null;
  onSelectDive: (id: string) => void;
};

export default function DivesList({
  dives,
  selectedDiveId,
  onSelectDive,
}: Props) {
  if (dives.length === 0) {
    return <div className="p-4 text-sm text-gray-500">No dives available</div>;
  }

  return (
    <ul className="divide-y">
      {dives.map((dive) => (
        <DiveListItem
          key={dive.id}
          dive={dive}
          isSelected={selectedDiveId === dive.id}
          onSelect={() => onSelectDive(dive.id)}
        />
      ))}
    </ul>
  );
}
