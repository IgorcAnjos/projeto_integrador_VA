import React, {useCallback, useState} from "react";
import {Animated, FlatList, Pressable, StyleSheet, Switch, Text, TextInput, View} from "react-native";
import {SafeAreaProvider} from "react-native-safe-area-context";
import {Collapsible, CollapsibleContent, CollapsibleTrigger,} from "@/components/ui/collapsible";
import {ChevronsUpDown, Trash} from "lucide-react-native";
import {Button} from "@/components/ui/button";
import {Icon} from "@/components/ui/icon";
import {ProjectTodoEntity} from "@/database/project-todo";
import {useProjectTodoModel} from "@/models/projectTodos";

interface ProjectTodosListProps {
    projectId: ProjectTodoEntity["projectId"],
    projectTodos: ProjectTodoEntity[];
    handleRefreshProject: () => Promise<void>
}

const ProjectTodosKPIList = ({projectId, projectTodos, handleRefreshProject}: ProjectTodosListProps) => {
    const [loading, setLoading] = useState(false);
    const projectTodoModel = useProjectTodoModel();
    const [newTodoDescription, setNewTodoDescription] = useState<ProjectTodoEntity["description"]>("");
    const [buttonScale] = useState(new Animated.Value(1));

    const todosDone = projectTodos.reduce(
        (qtd: number, item: ProjectTodoEntity) =>
            qtd + (item.status === "DONE" ? 1 : 0),
        0
    );
    const todosPending = projectTodos.length - todosDone;
    const todosProgress = projectTodos.length ? Number(((todosDone / projectTodos.length) * 100)?.toFixed(0)) : 0

    const handleInsertTodo = useCallback(async (description: ProjectTodoEntity['description']) => {
        setLoading(true);
        try {
            console.log("inserindo TODO", {projectId})
            const inserted = await projectTodoModel.insert({
                projectId,
                description,
                status: "PEND",
            })
            console.log('inserted', inserted)
            setNewTodoDescription("")
            await handleRefreshProject();
        } finally {
            setLoading(false);
        }
    }, [])

    const handlePressSwitchTodo = useCallback(async (todo: ProjectTodoEntity) => {
        setLoading(true);
        try {
            const newTodoStatus = todo.status === "DONE" ? "PEND" : "DONE";
            const inserted = await projectTodoModel.update({
                id: todo.id,
                projectId: todo.projectId,
                description: todo.description,
                status: newTodoStatus
            })
            console.log('inserted', inserted)
            setNewTodoDescription("")
            await handleRefreshProject();
        } finally {
            setLoading(false);
        }
    }, [])

    const handleRemoveTodo = useCallback(async (projectTodoId: ProjectTodoEntity['id']) => {
        setLoading(true);
        try {
            await projectTodoModel.delete(projectTodoId!)
            await handleRefreshProject();
        } finally {
            setLoading(false);
        }
    }, [])


    return (
        <SafeAreaProvider>
            <Collapsible style={styles.collapsibleContainer}>
                <View style={styles.headerContainer}>
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>
                            To-Do: {`${todosDone}/${projectTodos.length}`}
                        </Text>
                        <Text style={styles.summaryText}>
                            Concluídos: {todosDone} · Pendentes: {todosPending}
                        </Text>
                        <View style={styles.progressContainer}>

                            <Text style={styles.progressText}>{todosProgress}%</Text>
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

                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="Adicionar nova tarefa..."
                            placeholderTextColor="#999"
                            value={newTodoDescription}
                            onChange={(event) => setNewTodoDescription(event.nativeEvent.text || "")}
                            editable={!loading}
                        />
                        <Animated.View style={{transform: [{scale: buttonScale}]}}>
                            <Pressable
                                onPress={() => handleInsertTodo(newTodoDescription)}
                                disabled={!newTodoDescription?.length || loading}
                                style={[
                                    styles.addButton,
                                    (!newTodoDescription?.length || loading) && styles.addButtonDisabled
                                ]}
                            >
                                <Text style={styles.addButtonText}>+</Text>
                            </Pressable>
                        </Animated.View>
                    </View>

                    <View style={styles.divider}/>


                    <FlatList
                        data={projectTodos}
                        keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
                        renderItem={({item}) => {
                            const isEnabled = item.status === "DONE"
                            return (
                                <View style={[
                                    styles.todoItem,
                                    isEnabled && styles.todoItemDone
                                ]}>
                                    <Switch
                                        trackColor={{false: '#BDBDBD', true: '#81C784'}}
                                        thumbColor={isEnabled ? '#4CAF50' : '#F5F5F5'}
                                        onChange={() => handlePressSwitchTodo(item)}
                                        value={isEnabled}
                                        disabled={loading}
                                    />
                                    <Text style={[
                                        styles.todoText,
                                        isEnabled && styles.todoTextDone
                                    ]}>
                                        {item.description}
                                    </Text>
                                    <Pressable
                                        onPress={() => handleRemoveTodo(item.id)}
                                        style={styles.deleteButton}
                                        disabled={loading}
                                    >
                                        <Trash color="#E53935" size={20}/>
                                    </Pressable>
                                </View>
                            )
                        }}
                        ListEmptyComponent={
                            <Text style={styles.emptyText}>
                                Nenhuma tarefa adicionada ainda
                            </Text>
                        }
                    />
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
        // marginHorizontal: 16,
        overflow: "hidden",
        backgroundColor: "#FFFFFF",
    },
    headerContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
    },
    textContainer: {
        flex: 1,
        paddingRight: 12,
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#222",
        marginBottom: 4,
    },
    summaryText: {
        fontSize: 14,
        color: "#555",
        marginBottom: 8,
    },
    progressContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    progressBarBackground: {
        flex: 1,
        height: 8,
        width: 100,
        padding: 0,
        margin: 0,
        gap: 0,
        backgroundColor: "#E0E0E0",
        borderRadius: 4,
        overflow: "hidden",
    },
    progressBarFill: {
        height: "100%",
        backgroundColor: "#4CAF50",
        borderRadius: 4,
        margin: 0,
        gap: 0,
        padding: 0
    },
    progressText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#4CAF50",
        minWidth: 45,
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
    },
    divider: {
        height: 1,
        backgroundColor: "rgba(0,0,0,0.08)",
        marginVertical: 12,
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    input: {
        flex: 1,
        height: 48,
        borderWidth: 1,
        borderColor: "#E0E0E0",
        borderRadius: 8,
        paddingHorizontal: 12,
        fontSize: 15,
        color: "#333",
        backgroundColor: "#FAFAFA",
    },
    addButton: {
        backgroundColor: "#4CAF50",
        borderRadius: 24,
        width: 48,
        height: 48,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#4CAF50",
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 3,
    },
    addButtonDisabled: {
        backgroundColor: "#BDBDBD",
        shadowOpacity: 0,
        elevation: 0,
    },
    addButtonText: {
        color: "white",
        fontSize: 28,
        fontWeight: "bold",
        lineHeight: 28,
    },
    loadingContainer: {
        paddingVertical: 24,
        alignItems: "center",
        justifyContent: "center",
    },
    loadingText: {
        marginTop: 12,
        fontSize: 14,
        color: "#666",
    },
    todoItem: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 12,
        paddingHorizontal: 8,
        marginBottom: 8,
        backgroundColor: "#FAFAFA",
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#E0E0E0",
    },
    todoItemDone: {
        backgroundColor: "#E8F5E9",
        borderColor: "#C8E6C9",
    },
    todoText: {
        flex: 1,
        fontSize: 15,
        color: "#333",
        marginHorizontal: 12,
    },
    todoTextDone: {
        textDecorationLine: "line-through",
        color: "#757575",
    },
    deleteButton: {
        padding: 4,
    },
    emptyText: {
        textAlign: "center",
        color: "#999",
        fontSize: 14,
        fontStyle: "italic",
        paddingVertical: 16,
    },
});

export default ProjectTodosKPIList;