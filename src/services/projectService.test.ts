import { describe, expect, it } from "vitest";
import { NotFoundError, ValidationError } from "@/lib/errors";
import { getProjectDetail, listProjects } from "@/services/projectService";

describe("projectService", () => {
  it("lists all projects and filters by tech stack and search query", () => {
    const all = listProjects();
    expect(all.total).toBe(6);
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
    expect(detail.project.liveUrl).toBeUndefined();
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
});
