import type {SQLiteDatabase} from "expo-sqlite";

import {log} from "./common";

export interface ProjectNoteEntity {
    id?: number;
    projectId: number;
    level: string;
    note: string;
    image: string | null;
}

const validLevels = ["LOW", "MED", "HIGH"] as const;
export type ProjectNoteLevel = (typeof validLevels)[number];

const validateLevel = (level: string): ProjectNoteLevel => {
    if (!validLevels.includes(level as ProjectNoteLevel)) {
        throw new Error(`Invalid note level: ${level}`);
    }
    return level as ProjectNoteLevel;
};

export const createProjectNotesTable = async (
    db: SQLiteDatabase
): Promise<void> => {
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS project_notes
        (
            id
            INTEGER
            PRIMARY
            KEY
            AUTOINCREMENT,
            project_id
            INTEGER
            NOT
            NULL,
            level
            TEXT
            NOT
            NULL,
            note
            TEXT,
            image
            TEXT,
            FOREIGN
            KEY
        (
            project_id
        ) REFERENCES projects
        (
            id
        ) ON DELETE CASCADE
            );
    `);
};

export const insertProjectNote = async (
    db: SQLiteDatabase,
    note: Omit<ProjectNoteEntity, "id">
): Promise<number> => {
    const level = validateLevel(note.level);

    const result = await db.runAsync(
        `INSERT INTO project_notes (project_id, note, level, image)
         VALUES (?, ?, ?, ?);`,
        [note.projectId, note.note, level, note.image]
    );
    log("INFO", "NOTE_INSERT", `Created note ${result.lastInsertRowId}`);
    return result.lastInsertRowId;
};

export const listProjectNotes = async (
    db: SQLiteDatabase,
    projectId: number
): Promise<ProjectNoteEntity[]> => {
    const rows = await db.getAllAsync<ProjectNoteEntity>(
        `SELECT id, project_id as projectId, note, level, image
         FROM project_notes
         WHERE project_id = ?
         ORDER BY id DESC;`,
        [projectId]
    );
    return rows;
};

export const getProjectNoteById = async (
    db: SQLiteDatabase,
    id: number
): Promise<ProjectNoteEntity | null> => {
    const row = await db.getFirstAsync<ProjectNoteEntity>(
        `SELECT id, project_id as projectId, note, level, image
         FROM project_notes
         WHERE id = ?;`,
        [id]
    );
    return row ?? null;
};

export const updateProjectNote = async (
    db: SQLiteDatabase,
    note: ProjectNoteEntity
): Promise<void> => {
    if (note.id == null) throw new Error("Note id is required");
    const level = validateLevel(note.level);
    await db.runAsync(
        `UPDATE project_notes
         SET project_id = ?,
             note       = ?,
             level      = ?,
             image      = ?
         WHERE id = ?;`,
        [note.projectId, note.note, level, note.image, note.id]
    );
    log("INFO", "NOTE_UPDATE", `Updated note ${note.id}`);
};

export const deleteProjectNote = async (
    db: SQLiteDatabase,
    id: number
): Promise<void> => {
    await db.runAsync(`DELETE
                       FROM project_notes
                       WHERE id = ?;`, [id]);
    log("INFO", "NOTE_DELETE", `Deleted note ${id}`);
};
