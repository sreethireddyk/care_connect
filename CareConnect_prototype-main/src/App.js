import React, { useState } from "react";
import HomeScreen from "./screens/HomeScreen";
import MedicalScreen from "./screens/MedicalScreen";
import HomeVisitScreen from "./screens/HomeVisitScreen";
import EmergencyScreen from "./screens/EmergencyScreen";
import SupportScreen from "./screens/SupportScreen";
import CompanionshipScreen from "./screens/CompanionshipScreen";

function App() {
  const [screen, setScreen] = useState("home"); 
  const [language, setLanguage] = useState("en");

  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#f5f7fa", minHeight: "100vh" }}>
      {screen === "home" && <HomeScreen setScreen={setScreen} language={language} setLanguage={setLanguage} />}
      {screen === "medical" && <MedicalScreen setScreen={setScreen} language={language} />}
      {screen === "homeVisit" && <HomeVisitScreen setScreen={setScreen} language={language} />}
      {screen === "emergency" && <EmergencyScreen setScreen={setScreen} language={language} />}
      {screen === "support" && <SupportScreen setScreen={setScreen} language={language} />}
      {screen === "companionship" && <CompanionshipScreen setScreen={setScreen} language={language} />}
    </div>
  );
}

export default App;
