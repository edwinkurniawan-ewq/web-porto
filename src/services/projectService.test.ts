import { afterEach, describe, expect, it, vi } from "vitest";
import * as projectRepository from "@/repositories/projectRepository";
import { NotFoundError, ValidationError } from "@/lib/errors";
import {
  checkDemoAvailability,
  getProjectDetail,
  listProjects,
} from "@/services/projectService";

describe("projectService", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("lists all projects and filters by tech stack and search query", () => {
    const all = listProjects();
    expect(all.total).toBeGreaterThanOrEqual(4);
    expect(all.techStacks).toContain("C++");

    const filteredByTech = listProjects({ tech: "python" });
    expect(filteredByTech.projects.length).toBe(1);
    expect(filteredByTech.projects[0].title).toBe("Tsaritsa: Searching for Gnosis");

    const filteredByQuery = listProjects({ q: "e-payroll" });
    expect(filteredByQuery.projects.length).toBe(1);
    expect(filteredByQuery.projects[0].title).toBe("Sistem Karyawan PT AIYAIYA");
  });

  it("rejects overly long query filters with ValidationError", () => {
    expect(() => listProjects({ tech: "x".repeat(41) })).toThrow(
      ValidationError,
    );
    expect(() => listProjects({ q: "y".repeat(81) })).toThrow(ValidationError);
  });

  it("returns project detail with adjacent and other projects for valid UUID", () => {
    const detail = getProjectDetail("550e8400-e29b-41d4-a716-446655440001");
    expect(detail.project.title).toBe("Wowit OS");
    expect(detail.adjacentProjects.previous).not.toBeNull();
    expect(detail.adjacentProjects.next).not.toBeNull();
    expect(detail.otherProjects.length).toBe(5);
  });

  it("throws ValidationError on non-UUID ID and NotFoundError on unknown UUID", () => {
    expect(() => getProjectDetail("not-a-uuid")).toThrow(ValidationError);
    expect(() =>
      getProjectDetail("550e8400-e29b-41d4-a716-999999999999"),
    ).toThrow(NotFoundError);
  });

  it("reports local demos as embeddable without making network calls", async () => {
    const result = await checkDemoAvailability(
      "550e8400-e29b-41d4-a716-446655440001",
    );
    expect(result.originType).toBe("local");
    expect(result.embeddable).toBe(true);
    expect(result.statusCode).toBe(200);
  });

  it("reports repo-only projects as non-embeddable without making network calls", async () => {
    const result = await checkDemoAvailability(
      "550e8400-e29b-41d4-a716-446655440004",
    );
    expect(result.demoUrl).toBeNull();
    expect(result.embeddable).toBe(false);
    expect(result.reason).toContain("repo-only");
  });

  it("detects blocked X-Frame-Options headers on external demo URLs", async () => {
    vi.spyOn(projectRepository, "getProjectById").mockReturnValue({
      id: "550e8400-e29b-41d4-a716-446655440099",
      title: "External Demo",
      description: "Demo eksternal",
      techStack: ["Next.js"],
      demoUrl: "https://external-demo.vercel.app",
      sourceRepoUrl: "https://github.com/devportfolio-id/external",
      thumbnailPath: null,
      technicalHighlight: "Highlight",
      category: "Web & Full-Stack",
      challenge: "Challenge",
      solution: "Solution",
    });

    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(null, {
        status: 200,
        headers: { "x-frame-options": "DENY" },
      }),
    );

    const result = await checkDemoAvailability(
      "550e8400-e29b-41d4-a716-446655440099",
    );
    expect(result.originType).toBe("external");
    expect(result.embeddable).toBe(false);
    expect(result.reason).toContain("X-Frame-Options: DENY");
  });
});
