import {ProjectEntity} from "@/database/project";
import {ProjectFullData, useProjectModel} from "@/models/project";
import React, {useCallback, useEffect, useState} from "react";
import {Text} from "@/components/ui/text";
import {FlatList, ScrollView, StyleSheet, View} from "react-native";
import {Button} from "@/components/ui/button";
import CreateProjectDialog from "@/pages/projects/components/createProjectDialog";
import {SafeAreaProvider} from "react-native-safe-area-context";
import ProjectItemList from "@/pages/projects/components/projectItemList";

const ProjectPage = () => {
    const projectModel = useProjectModel();
    const [projectList, setProjectList] = useState<ProjectFullData[]>([]);
    const [showCreateProjectDialog, setShowCreateProjectDialog] = useState(false)

    // ProjectCommands
    const refreshProjectList = useCallback(async () => {
        const getedProjectList = await projectModel.listAllData()
        console.log('getedProjectList', getedProjectList)
        setProjectList(getedProjectList || [])
    }, [projectModel])

    const createProject = useCallback(async (data: Omit<ProjectEntity, "id">) => {
        console.log("chamou a função", data)
        await projectModel.insert(data)
        await refreshProjectList()
        setShowCreateProjectDialog(false)
    }, [])

    const handleCreateProject = useCallback(async (data: Omit<ProjectEntity, "id">) => {
        await createProject(data)
        await refreshProjectList()
    }, [])


    const projects = projectModel.list()

    useEffect(() => {
        refreshProjectList()
    }, []);

    return (
        <SafeAreaProvider style={styles.container}>
            <Text style={styles.header}>Projetos</Text>
            <View>
                {
                    projectList.length ?

                        <ScrollView style={styles.listContainer}>
                            <FlatList
                                data={projectList}
                                scrollEnabled={false}
                                contentContainerStyle={{gap: 10}}
                                renderItem={({item}) => (
                                    <ProjectItemList
                                        handleRefreshProject={refreshProjectList}
                                        project={item}
                                        handleUpdateProject={async (project) => {
                                            await projectModel.update(project)
                                            await refreshProjectList()
                                        }}
                                        handleDeleteProject={async (projectId) => {
                                            await projectModel.delete(projectId!)
                                            await refreshProjectList()
                                        }}
                                    />
                                )}
                            />
                        </ScrollView>

                        :
                        <Text>
                            Ainda não estamos acompanhando nenhum projeto
                        </Text>
                }
            </View>
            {
                showCreateProjectDialog ?
                    <CreateProjectDialog handleCreateProject={handleCreateProject}
                                         onCloseCreateProjectDialog={() => setShowCreateProjectDialog(false)}/>
                    : ""
            }
            <Button style={styles.button} onPress={() => setShowCreateProjectDialog(true)}>
                <Text
                    style={styles.textButton}>+</Text>
            </Button>
        </SafeAreaProvider>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
        marginVertical: 20,
        marginHorizontal: 10
    },
    textButton: {
        fontSize: 30,
        fontWeight: "bold",
        color: "white",
        margin: "auto"
    },
    button: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        alignContent: "center",
        fontWeight: "bold",
        backgroundColor: "blue",
        height: 50,
        width: 80,
        textAlign: "center",
        margin: 'auto',
        borderRadius: 50
    },
    header: {
        fontSize: 24,
        fontWeight: "700",
        marginTop: 16,
        marginBottom: 8,
        textAlign: "center",
        color: "#1a1a1a",
    },
    listContainer: {
        width: "100%",
        height: "85%",
    },
    listItems: {
        width: "100%",
        flexDirection: 'row',
    }
});
export default ProjectPage;
