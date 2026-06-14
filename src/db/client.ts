import initSqlJs, { Database, SqlJsStatic } from "sql.js";
import sqlWasm from "sql.js/dist/sql-wasm.wasm?url";
import { get, set } from "idb-keyval";
import { schemaSql } from "./schema";

let sqlJs: SqlJsStatic | null = null;
let db: Database | null = null;

const STORAGE_KEY = "jobos-sqlite";

async function loadSqlJs() {
  if (sqlJs) return sqlJs;
  sqlJs = await initSqlJs({ locateFile: () => sqlWasm });
  return sqlJs;
}

export async function getDb() {
  if (db) return db;
  const SQL = await loadSqlJs();
  const stored = await get<Uint8Array | null>(STORAGE_KEY);
  db = stored ? new SQL.Database(stored) : new SQL.Database();
  db.exec("PRAGMA foreign_keys = ON;");
  db.exec(schemaSql);
  return db;
}

export async function persistDb() {
  if (!db) return;
  const data = db.export();
  await set(STORAGE_KEY, data);
}

export async function resetDb(clearStorage = false) {
  db = null;
  if (clearStorage) {
    await set(STORAGE_KEY, null);
  }
}

export function queryAll<T = Record<string, unknown>>(
  database: Database,
  sql: string,
  params: Array<string | number> = []
): T[] {
  const result = database.exec(sql, params);
  if (!result.length) return [];
  const { columns, values } = result[0];
  return values.map((row) => {
    const entry: Record<string, unknown> = {};
    columns.forEach((col, index) => {
      entry[col] = row[index];
    });
    return entry as T;
  });
}
