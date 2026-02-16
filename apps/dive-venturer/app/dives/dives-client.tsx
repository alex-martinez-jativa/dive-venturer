"use client";

import { useState } from "react";
import { DiveListItem } from "@/models/dive-list-item";
import DivesMap from "./components/DivesMap";
import DivesList from "./components/DivesList";

type Props = {
  dives: DiveListItem[];
};

export default function DivesClient({ dives }: Props) {
  const [selectedDiveId, setSelectedDiveId] = useState<string | null>(null);

  return (
    <div className="flex flex-col h-screen">
      <div className="h-1/2">
        <DivesMap
          dives={dives}
          selectedDiveId={selectedDiveId}
          onSelectDive={setSelectedDiveId}
        />
      </div>

      <div className="h-1/2 overflow-y-auto">
        <DivesList
          dives={dives}
          selectedDiveId={selectedDiveId}
          onSelectDive={setSelectedDiveId}
        />
      </div>
    </div>
  );
}
