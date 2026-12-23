import { NextResponse } from "next/server";
import { getAllProjects } from "@/repositories/projectRepository";

export async function GET() {
  const projectCount = getAllProjects().length;

  return NextResponse.json(
    {
      status: "ok",
      service: "devportfolio-live-demo",
      projectsAvailable: projectCount,
    },
    { status: 200 },
  );
}
