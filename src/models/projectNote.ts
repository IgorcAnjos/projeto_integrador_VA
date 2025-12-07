import React from "react";
import type {SQLiteDatabase} from "expo-sqlite";

import {useDatabase} from "../database/common";
import {
    deleteProjectNote,
    getProjectNoteById,
    insertProjectNote,
    listProjectNotes,
    type ProjectNoteEntity,
    updateProjectNote
} from "@/database/project-notes";

export class projectNoteModel {
    private readonly db: SQLiteDatabase;

    constructor(db: SQLiteDatabase) {
        this.db = db;
    }

    static fromDatabase(db: SQLiteDatabase): projectNoteModel {
        return new projectNoteModel(db);
    }

    static useModel(): projectNoteModel {
        const db = useDatabase();
        return React.useMemo(() => new projectNoteModel(db), [db]);
    }

    insert(projectNote: Omit<ProjectNoteEntity, "id">): Promise<number> {
        console.log('projectNote', projectNote);
        return insertProjectNote(this.db, projectNote);
    }

    list(projectId: ProjectNoteEntity["projectId"]): Promise<ProjectNoteEntity[]> {
        return listProjectNotes(this.db, projectId);
    }

    getById(id: number): Promise<ProjectNoteEntity | null> {
        return getProjectNoteById(this.db, id);
    }

    update(project: ProjectNoteEntity): Promise<void> {
        return updateProjectNote(this.db, project);
    }

    delete(id: number): Promise<void> {
        return deleteProjectNote(this.db, id);
    }
}

export const useProjectNoteModel = (): projectNoteModel => projectNoteModel.useModel();
