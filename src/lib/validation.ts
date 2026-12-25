import { z } from "zod";
import { NextResponse } from "next/server";
import { AppError } from "./errors";

export const projectIdSchema = z
  .string()
  .trim()
  .uuid("ID proyek harus berupa UUID yang valid.");

export function isValidLocalDemoPath(value: string): boolean {
  if (!value.startsWith("/demos/")) return false;
  if (value.startsWith("//") || value.includes("..")) return false;
  return /^\/demos\/[a-zA-Z0-9._/-]+$/.test(value);
}

export function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function isExternalDemoUrl(demoUrl: string): boolean {
  return isValidHttpUrl(demoUrl);
}

export function getDemoSandboxAttributes(demoUrl: string): string {
  if (isExternalDemoUrl(demoUrl)) {
    return "allow-scripts allow-forms allow-same-origin allow-popups";
  }
  return "allow-scripts allow-forms allow-popups";
}

export const safeDemoUrlSchema = z
  .string()
  .trim()
  .refine(
    (value) => isValidLocalDemoPath(value) || isValidHttpUrl(value),
    "URL demo harus berupa path /demos/* atau URL HTTP/HTTPS yang valid.",
  );

export const safeRepoUrlSchema = z
  .string()
  .trim()
  .refine(
    (value) => isValidHttpUrl(value),
    "URL repository harus berupa URL HTTP/HTTPS yang valid.",
  );

export const projectCategorySchema = z.enum([
  "Systems & OS",
  "AI & Game Dev",
  "Web & Full-Stack",
]);

export const projectSchema = z.object({
  id: projectIdSchema,
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().min(1).max(500),
  techStack: z.array(z.string().trim().min(1).max(40)).min(1),
  demoUrl: safeDemoUrlSchema.nullable(),
  sourceRepoUrl: safeRepoUrlSchema,
  statusBadge: z.string().trim().min(1).max(60).optional(),
  thumbnailPath: z.string().trim().min(1).nullable(),
  technicalHighlight: z.string().trim().min(1).max(800),
  category: projectCategorySchema,
  challenge: z.string().trim().min(1).max(1200),
  solution: z.string().trim().min(1).max(1200),
});

export const projectListQuerySchema = z.object({
  tech: z
    .string()
    .trim()
    .max(40, "Filter teknologi maksimal 40 karakter.")
    .optional()
    .transform((val) => (val && val.length > 0 ? val : undefined)),
  q: z
    .string()
    .trim()
    .max(80, "Kata kunci pencarian maksimal 80 karakter.")
    .optional()
    .transform((val) => (val && val.length > 0 ? val : undefined)),
});

export function formatZodFieldErrors(
  error: z.ZodError,
): Record<string, string[]> {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? issue.path.join(".") : "_root";
    if (!fieldErrors[key]) {
      fieldErrors[key] = [];
    }
    fieldErrors[key].push(issue.message);
  }
  return fieldErrors;
}

export function createApiErrorResponse(err: unknown): NextResponse {
  if (err instanceof AppError) {
    return NextResponse.json(
      {
        error: {
          code: err.code,
          message: err.message,
          ...(err.details ? { details: err.details } : {}),
        },
      },
      { status: err.statusCode },
    );
  }

  return NextResponse.json(
    {
      error: {
        code: "INTERNAL_ERROR",
        message: "Terjadi kesalahan internal saat memproses permintaan.",
      },
    },
    { status: 500 },
  );
}
