import { connection, NextResponse, type NextRequest } from "next/server";
import { createApiErrorResponse } from "@/lib/validation";
import { checkDemoAvailability } from "@/services/projectService";

export async function GET(
  _request: NextRequest,
  ctx: RouteContext<"/api/projects/[id]/demo-status">,
) {
  await connection();
  const { id } = await ctx.params;

  try {
    const result = await checkDemoAvailability(id);
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    return createApiErrorResponse(err);
  }
}
