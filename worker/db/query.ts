export type Database = Pick<D1Database, "prepare" | "batch">;

export type BindValue = string | number | null;

export async function first<T extends Record<string, unknown>>(
  db: Pick<D1Database, "prepare">,
  sql: string,
  params: readonly BindValue[] = [],
): Promise<T | null> {
  return (await db.prepare(sql).bind(...params).first<T>()) ?? null;
}

export async function all<T extends Record<string, unknown>>(
  db: Pick<D1Database, "prepare">,
  sql: string,
  params: readonly BindValue[] = [],
): Promise<T[]> {
  const result = await db.prepare(sql).bind(...params).all<T>();
  return result.results ?? [];
}

export async function run(
  db: Pick<D1Database, "prepare">,
  sql: string,
  params: readonly BindValue[] = [],
): Promise<D1Result> {
  return db.prepare(sql).bind(...params).run();
}

export async function count(db: Pick<D1Database, "prepare">, sql: string, params: readonly BindValue[] = []): Promise<number> {
  const row = await first<{ count: number }>(db, sql, params);
  return Number(row?.count ?? 0);
}
