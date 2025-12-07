import type {SQLiteDatabase} from "expo-sqlite";

import {log, type StatusCode} from "./common";

export interface ProjectTodoEntity {
    id?: number;
    projectId: number;
    description: string;
    status: StatusCode;
}

export const createProjectTodosTable = async (
    db: SQLiteDatabase
): Promise<void> => {
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS project_todos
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
            description
            TEXT
            NOT
            NULL,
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
        )),
            FOREIGN KEY
        (
            project_id
        ) REFERENCES projects
        (
            id
        ) ON DELETE CASCADE
            );
    `);
};

export const insertProjectTodo = async (
    db: SQLiteDatabase,
    todo: Omit<ProjectTodoEntity, "id">
): Promise<number> => {
    console.log("cheguei aquiiiiiiiiiiiii", todo)
    const result = await db.runAsync(
        `INSERT INTO project_todos (project_id, description, status)
         VALUES (?, ?, ?);`,
        [todo.projectId, todo.description, todo.status]
    );
    log("INFO", "TODO_INSERT", `Created todo ${result.lastInsertRowId}`);
    return result.lastInsertRowId;
};

export const listProjectTodos = async (
    db: SQLiteDatabase,
    projectId: number
): Promise<ProjectTodoEntity[]> => {
    const rows = await db.getAllAsync<ProjectTodoEntity>(
        `SELECT id, project_id as projectId, description, status
         FROM project_todos
         WHERE project_id = ?
         ORDER BY id DESC;`,
        [projectId]
    );
    return rows;
};

export const getProjectTodoById = async (
    db: SQLiteDatabase,
    id: number
): Promise<ProjectTodoEntity | null> => {
    const row = await db.getFirstAsync<ProjectTodoEntity>(
        `SELECT id, project_id as projectId, description, status
         FROM project_todos
         WHERE id = ?;`,
        [id]
    );
    return row ?? null;
};

export const updateProjectTodo = async (
    db: SQLiteDatabase,
    todo: ProjectTodoEntity
): Promise<void> => {
    if (todo.id == null) throw new Error("Todo id is required");
    await db.runAsync(
        `UPDATE project_todos
         SET project_id  = ?,
             description = ?,
             status      = ?
         WHERE id = ?;`,
        [todo.projectId, todo.description, todo.status, todo.id]
    );
    log("INFO", "TODO_UPDATE", `Updated todo ${todo.id}`);
};

export const deleteProjectTodo = async (
    db: SQLiteDatabase,
    id: number
): Promise<void> => {
    await db.runAsync(`DELETE
                       FROM project_todos
                       WHERE id = ?;`, [id]);
    log("INFO", "TODO_DELETE", `Deleted todo ${id}`);
};
