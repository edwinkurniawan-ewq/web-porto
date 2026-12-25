import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PROJECTS_DATA } from "@/data/projects";
import {
  getDemoSandboxAttributes,
  isExternalDemoUrl,
  isValidHttpUrl,
  isValidLocalDemoPath,
  projectSchema,
} from "@/lib/validation";

describe("validation and URL security boundaries", () => {
  it("accepts valid local /demos/* paths and rejects traversal or protocol-relative paths", () => {
    expect(isValidLocalDemoPath("/demos/json-workbench.html")).toBe(true);
    expect(isValidLocalDemoPath("/demos/sub/app.html")).toBe(true);

    expect(isValidLocalDemoPath("/demos/../secret")).toBe(false);
    expect(isValidLocalDemoPath("//evil.example/demo.html")).toBe(false);
    expect(isValidLocalDemoPath("/other/demo.html")).toBe(false);
    expect(isValidLocalDemoPath("javascript:alert(1)")).toBe(false);
  });

  it("validates HTTP/HTTPS URLs and rejects dangerous schemes", () => {
    expect(isValidHttpUrl("https://my-demo.vercel.app")).toBe(true);
    expect(isValidHttpUrl("http://localhost:3001")).toBe(true);

    expect(isValidHttpUrl("javascript:alert(1)")).toBe(false);
    expect(isValidHttpUrl("data:text/html,<script>alert(1)</script>")).toBe(false);
    expect(isValidHttpUrl("/demos/local.html")).toBe(false);
  });

  it("applies strict sandbox attributes without allow-same-origin for local demos", () => {
    const localSandbox = getDemoSandboxAttributes("/demos/json-workbench.html");
    expect(localSandbox).toContain("allow-scripts");
    expect(localSandbox).toContain("allow-forms");
    expect(localSandbox).not.toContain("allow-same-origin");

    const externalUrl = "https://my-app.vercel.app";
    expect(isExternalDemoUrl(externalUrl)).toBe(true);
    const externalSandbox = getDemoSandboxAttributes(externalUrl);
    expect(externalSandbox).toContain("allow-scripts");
    expect(externalSandbox).toContain("allow-same-origin");
  });

  it("validates every hardcoded project against projectSchema and verifies local assets exist", () => {
    expect(PROJECTS_DATA.length).toBeGreaterThanOrEqual(3);

    for (const project of PROJECTS_DATA) {
      const parsed = projectSchema.safeParse(project);
      expect(parsed.success).toBe(true);

      if (project.demoUrl && !isExternalDemoUrl(project.demoUrl)) {
        const demoFile = path.join(
          process.cwd(),
          "public",
          project.demoUrl.replace(/^\//, ""),
        );
        expect(existsSync(demoFile)).toBe(true);
      }

      if (project.thumbnailPath) {
        const thumbFile = path.join(
          process.cwd(),
          "public",
          project.thumbnailPath.replace(/^\//, ""),
        );
        expect(existsSync(thumbFile)).toBe(true);
      }
    }
  });
});
