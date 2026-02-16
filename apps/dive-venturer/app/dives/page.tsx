import { DiveListItem } from "@/models/dive-list-item";
import DivesClient from "./dives-client";

async function getDives(): Promise<DiveListItem[]> {
  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

  const res = await fetch(`${baseUrl}/api/dives`, {
    cache: "no-store",
  });
  return res.json();
}

export default async function DivesPage() {
  const dives = await getDives();

  return <DivesClient dives={dives} />;
}
