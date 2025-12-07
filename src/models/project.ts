import React from "react";
import type {SQLiteDatabase} from "expo-sqlite";

import {useDatabase} from "../database/common";
import {
    createProjectsTable,
    deleteProject,
    getProjectById,
    insertProject,
    listProjects,
    type ProjectEntity,
    updateProject,
} from "../database/project";
import {listProjectTodos, ProjectTodoEntity} from "@/database/project-todo";
import {listProjectNotes, ProjectNoteEntity} from "@/database/project-notes";
import {initializeDatabase} from "@/database";

export interface ProjectFullData extends ProjectEntity {
    todos: Array<ProjectTodoEntity>
    notes: Array<ProjectNoteEntity>
}

export class projectModel {
    private readonly db: SQLiteDatabase;

    constructor(db: SQLiteDatabase) {
        this.db = db;
    }

    static fromDatabase(db: SQLiteDatabase): projectModel {
        return new projectModel(db);
    }

    static useModel(): projectModel {
        const db = useDatabase();
        initializeDatabase(db)
        return React.useMemo(() => new projectModel(db), [db]);
    }

    createTable(): Promise<void> {
        return createProjectsTable(this.db);
    }

    insert(project: Omit<ProjectEntity, "id">): Promise<number> {
        return insertProject(this.db, project);
    }

    list(): Promise<ProjectEntity[]> {
        return listProjects(this.db);
    }

    async listAllData(): Promise<ProjectFullData[]> {
        const projects = await listProjects(this.db);
        const fullData: ProjectFullData[] = [];
        for (const project of projects) {
            const projectId = project.id;
            const todos: Array<ProjectTodoEntity> = await listProjectTodos(this.db, projectId!)
            console.log('AAAAAAAAAAAAAAAAA', todos)
            const notes: Array<ProjectNoteEntity> = await listProjectNotes(this.db, projectId!)
            fullData.push({...project, todos, notes})
        }

        return fullData;
    }

    getById(id: number): Promise<ProjectEntity | null> {
        return getProjectById(this.db, id);
    }

    update(project: ProjectEntity): Promise<void> {
        return updateProject(this.db, project);
    }

    delete(id: number): Promise<void> {
        return deleteProject(this.db, id);
    }
}

export const useProjectModel = (): projectModel => projectModel.useModel();
