import { DiveListItem } from "../../models/dive-list-item";
import { DifficultyLevel, DiveStatus } from "../../models/dive";

export const dives: DiveListItem[] = [
  {
    id: "dive-001",
    title: "Blue Lagoon",
    location: "Malta",
    coordinates: { latitude: 35.9375, longitude: 14.3754 },
    difficulty: DifficultyLevel.MEDIUM,
    maxDepth: 30,
    duration: 50,
    coverImage: "/images/blue-lagoon.jpg",
    status: DiveStatus.PUBLISHED,
  },
  {
    id: "dive-002",
    title: "Great Barrier Reef",
    location: "Australia",
    coordinates: { latitude: -18.2871, longitude: 147.6992 },
    difficulty: DifficultyLevel.HARD,
    maxDepth: 35,
    duration: 60,
    coverImage: "/images/great-barrier-reef.jpg",
    status: DiveStatus.PUBLISHED,
  },
  {
    id: "dive-003",
    title: "Sharm El Sheikh",
    location: "Egypt",
    coordinates: { latitude: 27.9158, longitude: 34.3299 },
    difficulty: DifficultyLevel.EASY,
    maxDepth: 18,
    duration: 55,
    coverImage: "/images/sharm-el-sheikh.jpg",
    status: DiveStatus.PUBLISHED,
  },
];
