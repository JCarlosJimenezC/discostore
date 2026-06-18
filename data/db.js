import { DatabaseSync } from "node:sqlite";
import { cwd } from "node:process";

const dbPath = process.env.DB_PATH ?? `${cwd()}/data/albumes.db`;
export const db = new DatabaseSync(dbPath);
