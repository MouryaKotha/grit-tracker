import { z } from "zod";
import { logger } from "./logger";

/** Uniform return type for server actions. Never throw raw errors to the client. */
export type ActionResult<T = undefined> =
  | { ok: true; data: T; message?: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

export const ok = <T>(data: T, message?: string): ActionResult<T> => ({ ok: true, data, message });

export const fail = (error: string, fieldErrors?: Record<string, string[]>): ActionResult<never> => ({
  ok: false,
  error,
  fieldErrors,
});

export function fromZodError(error: z.ZodError): ActionResult<never> {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_form";
    (fieldErrors[key] ??= []).push(issue.message);
  }
  return fail("Please fix the highlighted fields.", fieldErrors);
}

type PgLikeError = { code?: string; message?: string; details?: string | null; hint?: string | null };

/** Map database errors to safe, human messages and log the detail server side. */
export function fromDbError(error: PgLikeError, context: string): ActionResult<never> {
  logger.error("Database error", { context, code: error.code, error: { message: error.message, details: error.details } });
  switch (error.code) {
    case "23505":
      return fail("That already exists.");
    case "23503":
      return fail("Something this depends on no longer exists. Refresh and try again.");
    case "23514":
    case "22023":
    case "22P02":
      return fail("Some of the values are out of range.");
    case "42501":
      return fail("You do not have permission to do that.");
    case "P0002":
    case "PGRST116":
      return fail("Not found. It may have been deleted.");
    case "28000":
      return fail("Your session has expired. Sign in again.");
    default:
      return fail("Something went wrong. Please try again.");
  }
}
