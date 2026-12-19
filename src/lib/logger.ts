/**
 * Minimal structured logger. Emits one JSON line per event on the server so
 * logs are greppable in any host, and readable console output in the browser.
 * Never log secrets, tokens, passwords or full profile payloads.
 */
type Level = "debug" | "info" | "warn" | "error";
type Context = Record<string, unknown>;

const LEVELS: Record<Level, number> = { debug: 10, info: 20, warn: 30, error: 40 };
const minLevel: Level =
  (process.env.LOG_LEVEL as Level | undefined) ?? (process.env.NODE_ENV === "production" ? "info" : "debug");

function serializeError(err: unknown) {
  if (err instanceof Error) return { name: err.name, message: err.message, stack: err.stack };
  if (err && typeof err === "object") return err;
  return { message: String(err) };
}

function emit(level: Level, message: string, context?: Context) {
  if (LEVELS[level] < LEVELS[minLevel]) return;
  if (process.env.NODE_ENV === "test" && level !== "error") return;
  const ctx = context && "error" in context ? { ...context, error: serializeError(context.error) } : context;
  if (typeof window === "undefined") {
    const line = JSON.stringify({ level, time: new Date().toISOString(), msg: message, ...ctx });
    if (level === "error") console.error(line);
    else if (level === "warn") console.warn(line);
    else console.log(line);
  } else {
    const fn = level === "error" ? console.error : level === "warn" ? console.warn : console.log;
    fn(`[grit] ${message}`, ctx ?? "");
  }
}

export const logger = {
  debug: (msg: string, ctx?: Context) => emit("debug", msg, ctx),
  info: (msg: string, ctx?: Context) => emit("info", msg, ctx),
  warn: (msg: string, ctx?: Context) => emit("warn", msg, ctx),
  error: (msg: string, ctx?: Context) => emit("error", msg, ctx),
};
