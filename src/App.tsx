import React from "react";
import { SQLiteProvider } from "expo-sqlite";

import MainApp from "./pages/MainApp";

export default function App() {
  return (
    <SQLiteProvider databaseName="app.db">
      <MainApp />
    </SQLiteProvider>
  );
}
