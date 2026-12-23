import { NextResponse, type NextRequest } from "next/server";
import { createApiErrorResponse } from "@/lib/validation";
import { listProjects } from "@/services/projectService";

export async function GET(request: NextRequest) {
  const tech = request.nextUrl.searchParams.get("tech") ?? undefined;
  const q = request.nextUrl.searchParams.get("q") ?? undefined;

  try {
    const result = listProjects({ tech, q });
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    return createApiErrorResponse(err);
  }
}
