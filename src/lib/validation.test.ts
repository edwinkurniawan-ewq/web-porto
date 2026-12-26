import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PROJECTS_DATA } from "@/data/projects";
import { isValidHttpUrl, projectSchema } from "@/lib/validation";

describe("validation and URL security boundaries", () => {
  it("validates HTTP/HTTPS URLs and rejects dangerous schemes", () => {
    expect(isValidHttpUrl("https://my-app.vercel.app")).toBe(true);
    expect(isValidHttpUrl("http://localhost:3001")).toBe(true);

    expect(isValidHttpUrl("javascript:alert(1)")).toBe(false);
    expect(isValidHttpUrl("data:text/html,<script>alert(1)</script>")).toBe(false);
    expect(isValidHttpUrl("/demos/local.html")).toBe(false);
  });

  it("validates every hardcoded project against projectSchema and verifies local assets exist", () => {
    expect(PROJECTS_DATA.length).toBe(4);

    for (const project of PROJECTS_DATA) {
      const parsed = projectSchema.safeParse(project);
      expect(parsed.success).toBe(true);

      if (project.liveUrl) {
        expect(isValidHttpUrl(project.liveUrl)).toBe(true);
      }

      expect(project.thumbnailUrl.startsWith("/thumbnails/")).toBe(true);
      const thumbFile = path.join(
        process.cwd(),
        "public",
        project.thumbnailUrl.replace(/^\//, ""),
      );
      expect(existsSync(thumbFile)).toBe(true);
    }
  });

  it("allows optional liveUrl only for valid HTTP/HTTPS URLs", () => {
    const base = PROJECTS_DATA[0];

    expect(projectSchema.safeParse({ ...base, liveUrl: undefined }).success).toBe(true);
    expect(
      projectSchema.safeParse({ ...base, liveUrl: "https://app.example.com" })
        .success,
    ).toBe(true);
    expect(
      projectSchema.safeParse({ ...base, liveUrl: "javascript:alert(1)" })
        .success,
    ).toBe(false);
    expect(
      projectSchema.safeParse({ ...base, liveUrl: "/demos/local.html" }).success,
    ).toBe(false);
  });
});
