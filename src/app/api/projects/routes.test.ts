import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";
import { GET as getHealth } from "@/app/api/health/route";
import { GET as getProjects } from "@/app/api/projects/route";
import { GET as getProjectById } from "@/app/api/projects/[id]/route";
import { GET as getDemoStatus } from "@/app/api/projects/[id]/demo-status/route";

vi.mock("next/server", async (importOriginal) => {
  const actual = await importOriginal<typeof import("next/server")>();
  return {
    ...actual,
    connection: vi.fn(async () => undefined),
  };
});

describe("API Route Handlers", () => {
  it("GET /api/health returns 200 with service metadata", async () => {
    const res = await getHealth();
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.status).toBe("ok");
    expect(body.projectsAvailable).toBeGreaterThanOrEqual(4);
  });

  it("GET /api/projects filters results and validates query params at boundary", async () => {
    const okReq = new NextRequest("http://localhost:3000/api/projects?tech=C%2B%2B");
    const okRes = await getProjects(okReq);
    expect(okRes.status).toBe(200);
    const okBody = await okRes.json();
    expect(okBody.total).toBe(1);
    expect(okBody.projects[0].title).toBe("The Programmer's Nightmare");

    const badReq = new NextRequest(
      `http://localhost:3000/api/projects?q=${"a".repeat(90)}`,
    );
    const badRes = await getProjects(badReq);
    expect(badRes.status).toBe(400);
    const badBody = await badRes.json();
    expect(badBody.error.code).toBe("VALIDATION_ERROR");
    expect(JSON.stringify(badBody)).not.toContain("node_modules");
  });

  it("GET /api/projects/[id] returns 200, 400, or 404 appropriately", async () => {
    const okRes = await getProjectById(
      new NextRequest("http://localhost:3000/api/projects/550e8400-e29b-41d4-a716-446655440001"),
      {
        params: Promise.resolve({ id: "550e8400-e29b-41d4-a716-446655440001" }),
      } as never,
    );
    expect(okRes.status).toBe(200);
    const okBody = await okRes.json();
    expect(okBody.project.title).toBe("Wowit OS");

    const invalidRes = await getProjectById(
      new NextRequest("http://localhost:3000/api/projects/invalid-id"),
      { params: Promise.resolve({ id: "invalid-id" }) } as never,
    );
    expect(invalidRes.status).toBe(400);

    const missingRes = await getProjectById(
      new NextRequest("http://localhost:3000/api/projects/550e8400-e29b-41d4-a716-999999999999"),
      {
        params: Promise.resolve({ id: "550e8400-e29b-41d4-a716-999999999999" } ),
      } as never,
    );
    expect(missingRes.status).toBe(404);
  });

  it("GET /api/projects/[id]/demo-status returns embed status for valid project", async () => {
    const res = await getDemoStatus(
      new NextRequest(
        "http://localhost:3000/api/projects/550e8400-e29b-41d4-a716-446655440001/demo-status",
      ),
      {
        params: Promise.resolve({ id: "550e8400-e29b-41d4-a716-446655440001" }),
      } as never,
    );
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.embeddable).toBe(true);
    expect(body.originType).toBe("local");
  });
});
