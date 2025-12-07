import React from "react";
import type {SQLiteDatabase} from "expo-sqlite";

import {useDatabase} from "../database/common";
import {
    deleteProjectTodo,
    getProjectTodoById,
    insertProjectTodo,
    listProjectTodos,
    type ProjectTodoEntity,
    updateProjectTodo
} from "@/database/project-todo";

export class projectTodoModel {
    private readonly db: SQLiteDatabase;

    constructor(db: SQLiteDatabase) {
        this.db = db;
    }

    static fromDatabase(db: SQLiteDatabase): projectTodoModel {
        return new projectTodoModel(db);
    }

    static useModel(): projectTodoModel {
        const db = useDatabase();
        return React.useMemo(() => new projectTodoModel(db), [db]);
    }

    insert(projectTodo: Omit<ProjectTodoEntity, "id">): Promise<number> {
        return insertProjectTodo(this.db, projectTodo);
    }

    list(projectId: ProjectTodoEntity["projectId"]): Promise<ProjectTodoEntity[]> {
        return listProjectTodos(this.db, projectId);
    }

    getById(id: number): Promise<ProjectTodoEntity | null> {
        return getProjectTodoById(this.db, id);
    }

    update(project: ProjectTodoEntity): Promise<void> {
        return updateProjectTodo(this.db, project);
    }

    delete(id: number): Promise<void> {
        return deleteProjectTodo(this.db, id);
    }
}

export const useProjectTodoModel = (): projectTodoModel => projectTodoModel.useModel();
