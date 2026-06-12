import React, { useEffect } from "react";

const VoiceCommand = ({ setScreen, language }) => {
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support voice recognition.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = language === "en" ? "en-IN" : "te-IN"; // <-- dynamic language

    recognition.onresult = (event) => {
      const command = event.results[event.results.length - 1][0].transcript.toLowerCase();
      console.log("Heard:", command);

      if (language === "en") {
        if (command.includes("medical")) setScreen("medical");
        else if (command.includes("home visit")) setScreen("homeVisit");
        else if (command.includes("emergency")) setScreen("emergency");
        else if (command.includes("support")) setScreen("support");
        else if (command.includes("companion")) setScreen("companionship");
      } else {
        // Telugu commands
        if (command.includes("వైద్య")) setScreen("medical");
        else if (command.includes("హోమ్")) setScreen("homeVisit");
        else if (command.includes("అత్యవసర")) setScreen("emergency");
        else if (command.includes("సహాయం")) setScreen("support");
        else if (command.includes("సహచరుడు")) setScreen("companionship");
      }
    };

    recognition.start();

    function speak(text) {
      const speech = new SpeechSynthesisUtterance(text);
      speech.lang = language === "en" ? "en-IN" : "te-IN";
      window.speechSynthesis.speak(speech);
    }

    return () => recognition.stop();
  }, [setScreen, language]); // <-- dependency array includes language

  return (
    <div style={{ textAlign: "center", marginBottom: "30px" }}>
      <button
        style={{
          backgroundColor: "#2563eb",
          color: "white",
          padding: "12px 20px",
          borderRadius: "12px",
          border: "none",
          cursor: "pointer",
          fontSize: "18px"
        }}
      >
        🎙️ {language === "en" ? "Voice Assistant Active" : "వాయిస్ అసిస్టెంట్ ఆన్"}
      </button>
      <p style={{ color: "#555", marginTop: "10px" }}>
        {language === "en"
          ? 'Say “Medical”, “Home Visit”, “Emergency”, “Support”, or “Companion”'
          : 'పలకండి “వైద్య”, “హోమ్ విజిట్”, “అత్యవసర”, “సహాయం”, లేదా “సహచరుడు”'}
      </p>
    </div>
  );
};

export default VoiceCommand;
