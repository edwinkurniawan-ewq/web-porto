import { NextResponse, type NextRequest } from "next/server";
import { createApiErrorResponse } from "@/lib/validation";
import { getAllProjects } from "@/repositories/projectRepository";
import { getProjectDetail } from "@/services/projectService";

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({
    id: project.id,
  }));
}

export async function GET(
  _request: NextRequest,
  ctx: RouteContext<"/api/projects/[id]">,
) {
  const { id } = await ctx.params;

  try {
    const result = getProjectDetail(id);
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    return createApiErrorResponse(err);
  }
}
