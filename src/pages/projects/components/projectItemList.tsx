import React, {useCallback, useState} from "react";
import {Alert, Pressable, StyleSheet, Text, View} from "react-native";
import {SafeAreaProvider} from "react-native-safe-area-context";
import {Collapsible, CollapsibleContent, CollapsibleTrigger,} from "@/components/ui/collapsible";
import {ChevronsUpDown, Trash2} from "lucide-react-native";
import {Button} from "@/components/ui/button";
import {Icon} from "@/components/ui/icon";
import ProjectTodosKPIList from "@/pages/projects/components/projectTodosKPIList";
import {ProjectFullData} from "@/models/project";
import ProjectNoteList from "@/pages/projects/components/projectNotes";
import {ProjectEntity} from "@/database/project";
import {Picker} from '@react-native-picker/picker';
import type {StatusCode} from "@/database/common";

interface ProjectItemListProps {
    project: ProjectFullData;
    handleRefreshProject: () => Promise<void>
    handleUpdateProject: (project: ProjectEntity) => void
    handleDeleteProject: (projectId: ProjectEntity['id']) => void
}

const ProjectItemList = ({
                             project,
                             handleRefreshProject,
                             handleUpdateProject,
                             handleDeleteProject
                         }: ProjectItemListProps) => {
    const [selectedStatus, setSelectedStatus] = useState(project.status);

    enum backgroundCollorByStatus {
        "PEND" = "#FFF9C4",
        "EXEC" = "#C8E6C9",
        "ABAN" = "#FFCDD2",
        "DONE" = "#BBDEFB",
    }

    const statusLabels: Record<string, string> = {
        PEND: "Pendente",
        EXEC: "Em Execução",
        ABAN: "Abandonado",
        DONE: "Concluído",
    };

    const statusEmojis: Record<string, string> = {
        PEND: "⏳",
        EXEC: "🚀",
        ABAN: "❌",
        DONE: "✅",
    };

    const handleChangeStatusProject = useCallback(async (newStatus: StatusCode) => {
        setSelectedStatus(newStatus);
        let newProjectValue: ProjectEntity = {
            ...project,
            status: newStatus as StatusCode
        };
        await handleUpdateProject(newProjectValue);
        await handleRefreshProject();
    }, [project, handleRefreshProject, handleUpdateProject]);

    const confirmDeleteProject = useCallback(() => {
        Alert.alert(
            "Excluir Projeto",
            `Tem certeza que deseja excluir o projeto "${project.title}"? Esta ação não pode ser desfeita.`,
            [
                {
                    text: "Cancelar",
                    style: "cancel"
                },
                {
                    text: "Excluir",
                    style: "destructive",
                    onPress: () => handleDeleteProject(project.id)
                }
            ]
        );
    }, [project, handleDeleteProject]);

    return (
        <SafeAreaProvider>
            <Collapsible
                style={[
                    styles.collapsibleContainer,
                    {backgroundColor: backgroundCollorByStatus[project.status]},
                ]}
            >
                <View style={styles.headerContainer}>
                    <View style={styles.textContainer}>
                        <View style={styles.titleRow}>
                            <Text style={styles.title}>{project.title}</Text>
                            <View style={styles.statusBadge}>
                                <Text style={styles.statusEmoji}>
                                    {statusEmojis[project.status]}
                                </Text>
                                <Text style={styles.statusText}>
                                    {statusLabels[project.status]}
                                </Text>
                            </View>
                        </View>

                        <Text style={styles.subtitle}>ID: {project.id}</Text>

                        {project.description && (
                            <Text style={styles.description}>{project.description}</Text>
                        )}

                        <View style={styles.footerRow}>
                            <View style={styles.dateContainer}>
                                <Text style={styles.dateLabel}>📅</Text>
                                <Text style={styles.dateText}>{project.finalDate}</Text>
                            </View>
                        </View>
                    </View>

                    <CollapsibleTrigger asChild>
                        <Button style={styles.triggerButton}>
                            <Icon as={ChevronsUpDown} color="#fff" size={20}/>
                        </Button>
                    </CollapsibleTrigger>
                </View>

                <CollapsibleContent style={styles.contentContainer}>
                    <View style={styles.divider}/>

                    <View style={styles.statusSelectContainer}>
                        <Text style={styles.statusSelectLabel}>Altere o status atual</Text>
                        <View style={styles.pickerWrapper}>
                            <Picker
                                selectedValue={selectedStatus}
                                onValueChange={(itemValue) => handleChangeStatusProject(itemValue)}
                                style={styles.picker}
                            >
                                <Picker.Item
                                    label={`${statusEmojis.PEND} ${statusLabels.PEND}`}
                                    value="PEND"
                                />
                                <Picker.Item
                                    label={`${statusEmojis.EXEC} ${statusLabels.EXEC}`}
                                    value="EXEC"
                                />
                                <Picker.Item
                                    label={`${statusEmojis.DONE} ${statusLabels.DONE}`}
                                    value="DONE"
                                />
                                <Picker.Item
                                    label={`${statusEmojis.ABAN} ${statusLabels.ABAN}`}
                                    value="ABAN"
                                />
                            </Picker>
                        </View>
                    </View>

                    <View style={styles.divider}/>

                    <ProjectTodosKPIList
                        projectId={project.id!}
                        handleRefreshProject={handleRefreshProject}
                        projectTodos={project.todos}
                    />

                    <ProjectNoteList
                        projectId={project.id!}
                        handleRefreshProject={handleRefreshProject}
                        projectNotes={project.notes}
                    />

                    <View style={styles.divider}/>

                    <Pressable
                        style={styles.deleteButton}
                        onPress={confirmDeleteProject}
                    >
                        <Icon as={Trash2} color="#FFFFFF" size={18}/>
                        <Text style={styles.deleteButtonText}>Excluir Projeto</Text>
                    </Pressable>
                </CollapsibleContent>
            </Collapsible>
        </SafeAreaProvider>
    );
};

const styles = StyleSheet.create({
    collapsibleContainer: {
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "rgba(0,0,0,0.08)",
        shadowColor: "#000",
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 2,
        marginVertical: 8,
        marginHorizontal: 16,
        overflow: "hidden",
    },
    headerContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        padding: 16,
    },
    textContainer: {
        flex: 1,
        paddingRight: 12,
    },
    titleRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 6,
        flexWrap: "wrap",
        gap: 8,
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#222",
        flex: 1,
    },
    statusBadge: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "rgba(255,255,255,0.7)",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        gap: 4,
        borderWidth: 1,
        borderColor: "rgba(0,0,0,0.1)",
    },
    statusEmoji: {
        fontSize: 14,
    },
    statusText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#333",
    },
    subtitle: {
        fontSize: 12,
        color: "#666",
        marginBottom: 8,
        fontWeight: "500",
    },
    description: {
        fontSize: 15,
        color: "#444",
        lineHeight: 22,
        marginBottom: 12,
    },
    footerRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    dateContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "rgba(255,255,255,0.5)",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        gap: 6,
    },
    dateLabel: {
        fontSize: 14,
    },
    dateText: {
        fontSize: 13,
        color: "#555",
        fontWeight: "500",
    },
    triggerButton: {
        backgroundColor: "#666",
        borderRadius: 20,
        width: 40,
        height: 40,
        alignItems: "center",
        justifyContent: "center",
    },
    contentContainer: {
        paddingHorizontal: 16,
        paddingBottom: 16,
        paddingTop: 0,
        gap: 12,
    },
    divider: {
        height: 1,
        backgroundColor: "rgba(0,0,0,0.08)",
        marginVertical: 8,
    },
    statusSelectContainer: {
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: "rgba(0,0,0,0.08)",
    },
    statusSelectLabel: {
        fontSize: 16,
        fontWeight: "600",
        color: "#333",
        marginBottom: 12,
    },
    pickerWrapper: {
        backgroundColor: "#FAFAFA",
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#E0E0E0",
        overflow: "hidden",
    },
    picker: {
        height: 50,
        width: "100%",
    },
    deleteButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#E53935",
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 8,
        gap: 8,
        shadowColor: "#E53935",
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 3,
    },
    deleteButtonText: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "600",
    },
});

export default ProjectItemList;