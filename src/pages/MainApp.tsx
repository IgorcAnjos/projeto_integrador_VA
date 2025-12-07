import React from "react";
import { SafeAreaView, StyleSheet, Text } from "react-native";

import ProjectsPage from "./projects";

const MainApp = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ProjectsPage />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    marginTop: 16,
    marginBottom: 8,
    textAlign: "center",
    color: "#1a1a1a",
  },
});

export default MainApp;
