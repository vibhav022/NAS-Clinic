export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<{ success: boolean; meta: Record<string, unknown> }>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch<T = unknown>(statements: D1PreparedStatement[]): Promise<T[]>;
}

export async function getD1Database(): Promise<D1Database | null> {
  try {
    // @ts-expect-error -- cloudflare:workers is provided at runtime on Cloudflare Workers
    const mod = (await import("cloudflare:workers")) as {
      env?: { DB?: D1Database };
    };
    return mod?.env?.DB ?? null;
  } catch {
    return null;
  }
}

export async function getWorkerEnvVar(key: string): Promise<string | undefined> {
  try {
    // @ts-expect-error -- cloudflare:workers is provided at runtime on Cloudflare Workers
    const mod = (await import("cloudflare:workers")) as {
      env?: Record<string, unknown>;
    };
    const val = mod?.env?.[key];
    if (typeof val === "string" && val.trim()) {
      return val.trim();
    }
  } catch {
    // Not running inside Cloudflare Workers
  }
  const nodeVal = process.env[key];
  return typeof nodeVal === "string" && nodeVal.trim()
    ? nodeVal.trim()
    : undefined;
}

