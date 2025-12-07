import {ProjectEntity} from "@/database/project";
import React, {useEffect, useState} from "react";
import {Modal, Platform, Pressable, StyleSheet, TextInput, View} from "react-native";
import {Text} from "@/components/ui/text";
import {SafeAreaProvider} from "react-native-safe-area-context";
import DateTimePicker from '@react-native-community/datetimepicker';

interface CreateProjectDialogProps {
    handleCreateProject: (project: Omit<ProjectEntity, 'id'>) => void;
    onCloseCreateProjectDialog: () => void;
}

const CreateProjectDialog = ({
                                 handleCreateProject,
                                 onCloseCreateProjectDialog
                             }: CreateProjectDialogProps) => {
    const [projectData, setProjectData] = useState<Partial<ProjectEntity>>({});
    const [showInitialDatePicker, setShowInitialDatePicker] = useState(false);
    const [showFinalDatePicker, setShowFinalDatePicker] = useState(false);
    const [initialDate, setInitialDate] = useState(new Date());
    const [finalDate, setFinalDate] = useState(new Date());

    const handleChangeProjectData = (data: Partial<ProjectEntity>) => {
        setProjectData({
            ...projectData,
            title: data.title || "" || projectData.title,
            description: data.description || "" || projectData.description,
            initialDate: data.initialDate || "" || projectData.initialDate,
            finalDate: data.finalDate || "" || projectData.finalDate,
            status: data.status || "" || projectData.status,
        })
    }

    const onChangeInitialDate = (event: any, selectedDate?: Date) => {
        const currentDate = selectedDate || initialDate;
        setShowInitialDatePicker(Platform.OS === 'ios');
        setInitialDate(currentDate);

        const formattedDate = currentDate.toLocaleDateString('pt-BR');
        handleChangeProjectData({
            ...projectData,
            initialDate: formattedDate
        });
    };

    const onChangeFinalDate = (event: any, selectedDate?: Date) => {
        const currentDate = selectedDate || finalDate;
        setShowFinalDatePicker(Platform.OS === 'ios');
        setFinalDate(currentDate);

        const formattedDate = currentDate.toLocaleDateString('pt-BR');
        handleChangeProjectData({
            ...projectData,
            finalDate: formattedDate
        });
    };

    useEffect(() => {
        console.log("Create project", projectData)
    }, [projectData]);

    return (
        <SafeAreaProvider>
            <Modal
                animationType="slide"
                transparent={true}
            >
                <View style={styles.overlay}>
                    <View style={styles.modalContainer}>
                        <View style={styles.modalView}>
                            <Pressable
                                style={styles.closeButton}
                                onPress={() => onCloseCreateProjectDialog()}
                            >
                                <Text style={styles.closeButtonText}>✕</Text>
                            </Pressable>

                            <Text style={styles.modalTitle}>Novo Projeto</Text>
                            <Text style={styles.modalSubtitle}>Preencha os dados do projeto</Text>

                            <View style={styles.formContainer}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Título do projeto"
                                    placeholderTextColor="#999"
                                    value={projectData.title}
                                    onChange={(event) => handleChangeProjectData({
                                        ...projectData,
                                        title: event.nativeEvent.text || ""
                                    })}
                                />

                                <TextInput
                                    style={[styles.input, styles.textArea]}
                                    placeholder="Descrição (opcional)"
                                    placeholderTextColor="#999"
                                    value={projectData.description || undefined}
                                    onChange={(event) => handleChangeProjectData({
                                        ...projectData,
                                        description: event.nativeEvent.text || ""
                                    })}
                                    multiline
                                    numberOfLines={3}
                                    textAlignVertical="top"
                                />

                                <Pressable
                                    style={styles.dateButton}
                                    onPress={() => setShowInitialDatePicker(true)}
                                >
                                    <Text style={styles.dateButtonLabel}>📅 Data Inicial</Text>
                                    <Text style={styles.dateButtonValue}>
                                        {projectData.initialDate || "Selecionar"}
                                    </Text>
                                </Pressable>

                                {showInitialDatePicker && (
                                    <DateTimePicker
                                        value={initialDate}
                                        mode="date"
                                        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                        onChange={onChangeInitialDate}
                                    />
                                )}

                                <Pressable
                                    style={styles.dateButton}
                                    onPress={() => setShowFinalDatePicker(true)}
                                >
                                    <Text style={styles.dateButtonLabel}>📅 Data Final</Text>
                                    <Text style={styles.dateButtonValue}>
                                        {projectData.finalDate || "Selecionar"}
                                    </Text>
                                </Pressable>

                                {showFinalDatePicker && (
                                    <DateTimePicker
                                        value={finalDate}
                                        mode="date"
                                        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                        onChange={onChangeFinalDate}
                                    />
                                )}

                                <Pressable
                                    style={styles.submitButton}
                                    onPress={() => handleCreateProject({
                                        title: projectData.title || "Novo Projeto",
                                        finalDate: projectData.finalDate || null,
                                        initialDate: projectData.initialDate || null,
                                        description: projectData.description || null,
                                        status: projectData.status || "PEND"
                                    })}
                                >
                                    <Text style={styles.submitButtonText}>Criar Projeto</Text>
                                </Pressable>
                            </View>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaProvider>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
    },
    modalContainer: {
        width: '90%',
        maxWidth: 400,
    },
    modalView: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    closeButton: {
        position: 'absolute',
        right: 12,
        top: 12,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#E53935',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
        shadowColor: '#E53935',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.3,
        shadowRadius: 3,
        elevation: 4,
    },
    closeButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
        lineHeight: 18,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#222',
        marginBottom: 4,
        textAlign: 'center',
    },
    modalSubtitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 24,
        textAlign: 'center',
    },
    formContainer: {
        gap: 16,
    },
    input: {
        height: 48,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 15,
        color: '#333',
        backgroundColor: '#FAFAFA',
    },
    textArea: {
        height: 80,
        paddingTop: 12,
        paddingBottom: 12,
    },
    dateButton: {
        minHeight: 56,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 10,
        backgroundColor: '#FAFAFA',
        justifyContent: 'center',
    },
    dateButtonLabel: {
        fontSize: 12,
        color: '#666',
        marginBottom: 4,
        fontWeight: '500',
    },
    dateButtonValue: {
        fontSize: 15,
        color: '#333',
        fontWeight: '500',
    },
    submitButton: {
        backgroundColor: '#4CAF50',
        height: 52,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,
        shadowColor: '#4CAF50',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 3,
    },
    submitButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default CreateProjectDialog;