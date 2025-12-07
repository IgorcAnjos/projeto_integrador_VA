import type {SQLiteDatabase} from "expo-sqlite";

import {log, type StatusCode} from "./common";

export interface ProjectEntity {
    id?: number;
    title: string;
    description: string | null;
    initialDate: string | null;
    finalDate: string | null;
    status: StatusCode;
}

export const createProjectsTable = async (
    db: SQLiteDatabase
): Promise<void> => {
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS projects
        (
            id
            INTEGER
            PRIMARY
            KEY
            AUTOINCREMENT,
            title
            TEXT
            NOT
            NULL,
            description
            TEXT,
            initial_date
            TEXT,
            final_date
            TEXT,
            status
            TEXT
            NOT
            NULL
            CHECK (
            status
            IN
        (
            'PEND',
            'EXEC',
            'DONE',
            'ABAN'
        ))
            );
    `);
};

export const insertProject = async (
    db: SQLiteDatabase,
    project: Omit<ProjectEntity, "id">
): Promise<number> => {
    const result = await db.runAsync(
        `INSERT INTO projects (title, description, initial_date, final_date, status)
         VALUES (?, ?, ?, ?, ?);`,
        [
            project.title,
            project.description,
            project.initialDate,
            project.finalDate,
            project.status,
        ]
    );
    log("INFO", "PROJECT_INSERT", `Created project ${result.lastInsertRowId}`);
    return result.lastInsertRowId;
};

export const listProjects = async (
    db: SQLiteDatabase
): Promise<ProjectEntity[]> => {
    const rows = await db.getAllAsync<ProjectEntity>(
        `SELECT id, title, description, initial_date as initialDate, final_date as finalDate, status
         FROM projects
         ORDER BY id DESC;`
    );
    return rows;
};

export const getProjectById = async (
    db: SQLiteDatabase,
    id: number
): Promise<ProjectEntity | null> => {
    const row = await db.getFirstAsync<ProjectEntity>(
        `SELECT id, title, description, initial_date as initialDate, final_date as finalDate, status
         FROM projects
         WHERE id = ?;`,
        [id]
    );
    return row ?? null;
};

export const updateProject = async (
    db: SQLiteDatabase,
    project: ProjectEntity
): Promise<void> => {
    if (project.id == null) throw new Error("Project id is required");
    await db.runAsync(
        `UPDATE projects
         SET title = ?,
             description = ?,
             initial_date = ?,
             final_date = ?,
             status = ?
         WHERE id = ?;`,
        [
            project.title,
            project.description,
            project.initialDate,
            project.finalDate,
            project.status,
            project.id,
        ]
    );
    log("INFO", "PROJECT_UPDATE", `Updated project ${project.id}`);
};

export const deleteProject = async (
    db: SQLiteDatabase,
    id: number
): Promise<void> => {
    await db.runAsync(`DELETE
                       FROM projects
                       WHERE id = ?;`, [id]);
    log("INFO", "PROJECT_DELETE", `Deleted project ${id}`);
};
