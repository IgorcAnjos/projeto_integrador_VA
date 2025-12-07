import type { SQLiteDatabase } from "expo-sqlite";

import { log } from "../database/common";
import { createProjectNotesTable } from "../database/project-notes";
import { createProjectTodosTable } from "../database/project-todo";
import { createProjectsTable } from "../database/project";

export const initializeDatabase = async (db: SQLiteDatabase): Promise<void> => {
  try {
    log("INFO", "DB_INIT", "Initializing database schema");
    await db.execAsync("PRAGMA foreign_keys = ON;");
    await createProjectsTable(db);
    await createProjectTodosTable(db);
    await createProjectNotesTable(db);
    log("INFO", "DB_INIT", "Database schema ready");
  } catch (error) {
    log("ERROR", "DB_INIT", `Failed to initialize database: ${String(error)}`);
    throw error;
  }
};
