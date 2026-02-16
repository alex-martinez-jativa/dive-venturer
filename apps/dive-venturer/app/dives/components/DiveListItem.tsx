"use client";

import { useState } from "react";
import Image from "next/image";
import { DiveListItem as DiveListItemType } from "@/models/dive-list-item";
import clsx from "clsx";

type Props = {
  dive: DiveListItemType;
  isSelected: boolean;
  onSelect: () => void;
};

export default function DiveListItem({ dive, isSelected, onSelect }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <li
      className={clsx(
        "p-4 transition-colors",
        isSelected
          ? "bg-blue-50 border-l-4 border-blue-500"
          : "hover:bg-gray-50",
      )}
    >
      <button onClick={onSelect} className="w-full text-left">
        <div className="flex gap-3">
          <Image
            src={dive.coverImage}
            alt={dive.title}
            width={64}
            height={64}
            className="rounded object-cover flex-shrink-0"
          />

          <div className="flex-1">
            <h3 className="font-semibold">{dive.title}</h3>
            <p className="text-sm text-gray-600">{dive.location}</p>
            <p className="text-xs text-gray-500">
              {dive.maxDepth}m · {dive.duration} min · {dive.difficulty}
            </p>
          </div>
        </div>
      </button>

      {/* Expandable section */}
      <div className="mt-2">
        <button
          onClick={() => setExpanded((v) => !v)}
          className="text-sm text-blue-600"
        >
          {expanded ? "Hide details" : "View more"}
        </button>

        {expanded && (
          <div className="mt-2 text-sm text-gray-700 space-y-1">
            <p>
              Coordinates: {dive.coordinates.latitude},{" "}
              {dive.coordinates.longitude}
            </p>
            <p>Status: {dive.status}</p>
          </div>
        )}
      </div>
    </li>
  );
}
