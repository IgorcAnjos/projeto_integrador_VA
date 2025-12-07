import React, {useCallback, useEffect, useState} from "react";
import {Animated, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View} from "react-native";
import {SafeAreaProvider} from "react-native-safe-area-context";
import {Collapsible, CollapsibleContent, CollapsibleTrigger,} from "@/components/ui/collapsible";
import {ChevronsUpDown, Trash} from "lucide-react-native";
import {Button} from "@/components/ui/button";
import {Icon} from "@/components/ui/icon";
import {ProjectNoteEntity} from "@/database/project-notes";
import {useProjectNoteModel} from "@/models/projectNote";
import ImagePickerComponent from "@/pages/projects/components/imagePicker";

interface ProjectNotesListPops {
    projectId: ProjectNoteEntity["projectId"],
    projectNotes: ProjectNoteEntity[];
    handleRefreshProject: () => Promise<void>;
}

const ProjectNoteList = ({projectId, projectNotes, handleRefreshProject}: ProjectNotesListPops) => {
    const projectNoteModel = useProjectNoteModel();
    const [newImageBase64, setNewImageBase64] = useState("");
    const [newNote, setNewNote] = useState("");
    const [buttonScale] = useState(new Animated.Value(1));

    useEffect(() => {
        console.log(newImageBase64, "newImageBase64");
    }, [newImageBase64]);

    const handleInsertNote = useCallback(async () => {
        try {
            const note: ProjectNoteEntity = {
                note: newNote,
                image: newImageBase64,
                projectId,
                level: "LOW"
            }
            console.log("inserindo NOTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAaaa", note)
            const inserted = await projectNoteModel.insert(note)
            await handleRefreshProject();
            setNewNote("");
            setNewImageBase64("");
        } catch (error) {
            console.error(error);
        }
    }, [newNote, newImageBase64])

    const handleRemoveNote = useCallback(async (projectTodoId: ProjectNoteEntity['id']) => {
        try {
            await projectNoteModel.delete(projectTodoId!)
            await handleRefreshProject();
        } catch (error) {
            console.error(error);
        }
    }, [])


    return (
        <SafeAreaProvider>
            <Collapsible style={styles.collapsibleContainer}>
                <View style={styles.headerContainer}>
                    <View style={styles.textContainer}>
                        <Text style={styles.title}>📝 Notas</Text>
                        <Text style={styles.subtitle}>
                            {projectNotes.length} {projectNotes.length === 1 ? 'nota' : 'notas'}
                        </Text>
                    </View>
                    <CollapsibleTrigger asChild>
                        <Button style={styles.triggerButton}>
                            <Icon as={ChevronsUpDown} color="#fff" size={20}/>
                        </Button>
                    </CollapsibleTrigger>
                </View>

                <CollapsibleContent style={styles.contentContainer}>
                    <View style={styles.divider}/>

                    <View style={styles.addNoteSection}>
                        <ImagePickerComponent handlePickImage={(base64) => setNewImageBase64(base64)}/>

                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="Escreva sua nota aqui..."
                                placeholderTextColor="#999"
                                value={newNote}
                                onChange={(event) => setNewNote(event.nativeEvent.text || "")}
                                multiline
                                numberOfLines={3}
                                textAlignVertical="top"
                            />
                        </View>

                        <Animated.View style={{transform: [{scale: buttonScale}]}}>
                            <Pressable

                                onPress={() => handleInsertNote()}
                                disabled={!newNote.trim()}
                                style={[
                                    styles.addButton,
                                    !newNote.trim() && styles.addButtonDisabled
                                ]}
                            >
                                <Text style={styles.addButtonText}>Adicionar Nota</Text>
                            </Pressable>
                        </Animated.View>
                    </View>

                    <View style={styles.divider}/>

                    <FlatList
                        data={projectNotes}
                        keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
                        renderItem={({item}) => (
                            <View style={styles.noteCard}>
                                {item.image?.length ? (
                                    <View style={styles.noteWithImage}>
                                        <View style={styles.imageContainer}>
                                            <Image
                                                source={{uri: `data:image/jpeg;base64,${item.image}`}}
                                                style={styles.noteImage}
                                            />
                                        </View>
                                        <View style={styles.noteContent}>
                                            <Text style={styles.noteText}>{item.note}</Text>
                                        </View>
                                        <Pressable
                                            onPress={() => handleRemoveNote(item.id)}
                                            style={styles.deleteButton}
                                        >
                                            <Trash color="#E53935" size={20}/>
                                        </Pressable>
                                    </View>
                                ) : (
                                    <View style={styles.noteWithoutImage}>
                                        <Text style={styles.noteText}>{item.note}</Text>
                                        <Pressable
                                            onPress={() => handleRemoveNote(item.id)}
                                            style={styles.deleteButton}
                                        >
                                            <Trash color="#E53935" size={20}/>
                                        </Pressable>
                                    </View>
                                )}
                            </View>
                        )}
                        ListEmptyComponent={
                            <View style={styles.emptyContainer}>
                                <Text style={styles.emptyText}>📋</Text>
                                <Text style={styles.emptySubtext}>Nenhuma nota adicionada ainda</Text>
                            </View>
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
    subtitle: {
        fontSize: 14,
        color: "#666",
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
    addNoteSection: {
        gap: 12,
    },
    inputContainer: {
        marginTop: 8,
    },
    input: {
        minHeight: 80,
        borderWidth: 1,
        borderColor: "#E0E0E0",
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 12,
        fontSize: 15,
        color: "#333",
        backgroundColor: "#FAFAFA",
    },
    addButton: {
        backgroundColor: "#4CAF50",
        paddingVertical: 14,
        borderRadius: 8,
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
        fontSize: 16,
        fontWeight: "600",
    },
    noteCard: {
        backgroundColor: "#FAFAFA",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#E0E0E0",
        marginBottom: 12,
        overflow: "hidden",
    },
    noteWithImage: {
        padding: 12,
    },
    imageContainer: {
        width: "100%",
        alignItems: "center",
        marginBottom: 12,
        borderRadius: 8,
        overflow: "hidden",
        backgroundColor: "#F5F5F5",
    },
    noteImage: {
        width: "100%",
        height: 200,
        resizeMode: "cover",
    },
    noteContent: {
        marginBottom: 8,
    },
    noteWithoutImage: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 16,
    },
    noteText: {
        flex: 1,
        fontSize: 15,
        color: "#333",
        lineHeight: 22,
        paddingRight: 12,
    },
    deleteButton: {
        padding: 8,
        borderRadius: 8,
        backgroundColor: "#FFF",
        borderWidth: 1,
        borderColor: "#FFCDD2",
    },
    emptyContainer: {
        paddingVertical: 40,
        alignItems: "center",
        justifyContent: "center",
    },
    emptyText: {
        fontSize: 48,
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: "#999",
        fontStyle: "italic",
    },
});

export default ProjectNoteList;