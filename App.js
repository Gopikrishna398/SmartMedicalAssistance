import React from "react";
import Auth from "./components/Auth";
import OCRScanner from "./components/OCRScanner";
import MedicationList from "./components/MedicationList";

function App() {
  return (
    <div>
      <h1>Smart Medication Assistant</h1>
      <Auth />
      <OCRScanner />
      <MedicationList />
    </div>
  );
}

export default App;
