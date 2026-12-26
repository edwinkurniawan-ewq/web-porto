import { z } from "zod";
import { NextResponse } from "next/server";
import { AppError } from "./errors";

export const projectIdSchema = z
  .string()
  .trim()
  .uuid("ID proyek harus berupa UUID yang valid.");

export function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export const safeLiveUrlSchema = z
  .string()
  .trim()
  .refine(
    isValidHttpUrl,
    "URL situs live harus berupa URL HTTP/HTTPS yang valid.",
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
  "Mobile & Web",
]);

export const projectSchema = z.object({
  id: projectIdSchema,
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().min(1).max(500),
  techStack: z.array(z.string().trim().min(1).max(40)).min(1),
  liveUrl: safeLiveUrlSchema.optional(),
  sourceRepoUrl: safeRepoUrlSchema,
  statusBadge: z.string().trim().min(1).max(60).optional(),
  thumbnailUrl: z.string().trim().min(1),
  isMobileScreenshot: z.boolean().optional(),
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
