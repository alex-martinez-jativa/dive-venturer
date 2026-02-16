import { NextResponse } from "next/server";
import { dives } from "@/lib/mocks/dives";
import { logger } from "@/lib/logger";

export async function GET() {
  try {
    logger.info("dives_list_requested");
    return NextResponse.json(dives);
  } catch (error) {
    logger.error("dives_list_failed", { error });
    return NextResponse.json(
      { error: "Unable to fetch dives" },
      { status: 500 },
    );
  }
}
