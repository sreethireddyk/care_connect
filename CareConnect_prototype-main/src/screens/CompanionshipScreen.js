import React from "react";

function CompanionshipScreen({ setScreen, language }) {
  const myNumber = "+91-9876543210";

  const companions = language === "en"
    ? [
        { name: "Friendly Friend", desc: "Lively and cheerful companion to brighten your day." },
        { name: "Respectful Listener", desc: "Patient and caring, always ready to hear your stories." },
        { name: "Funny Buddy", desc: "Cracks jokes and makes seniors laugh." }
      ]
    : [
        { name: "మిత్ర స్నేహితుడు", desc: "మీ రోజును ప్రకాశింపచేయడానికి చురుకైన మరియు ఉల్లాసమైన సహచరుడు." },
        { name: "గౌరవనీయమైన శ్రోత", desc: "సహనశీలతతో, మీ కథలు వినడానికి ఎల్లప్పుడూ సిద్ధంగా ఉన్నారు." },
        { name: "వినోదపు బడీ", desc: "వినోదం చేసి, వృద్ధులను నవ్విస్తారు." }
      ];

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "60px 20px", textAlign: "center" }}>
      <h2 style={{ fontSize: "36px", marginBottom: "30px" }}>
        {language === "en" ? "Companionship" : "సహచరుడు"}
      </h2>
      <ul style={{ fontSize: "20px", lineHeight: "2", listStyleType: "none", padding: 0, marginBottom: "30px" }}>
        {companions.map((c, idx) => (
          <li key={idx} style={{ marginBottom: "20px", backgroundColor: "#f0f9ff", padding: "15px 20px", borderRadius: "12px", textAlign: "left" }}>
            <strong>{c.name}</strong>: {c.desc}
          </li>
        ))}
      </ul>
      <button
        onClick={() => window.location.href = `tel:${myNumber}`}
        style={{ padding: "20px 40px", borderRadius: "12px", border: "none", backgroundColor: "#3b82f6", color: "white", fontSize: "20px", cursor: "pointer" }}
      >
        {language === "en" ? "📞 Contact Now" : "📞 వెంటనే కాల్ చేయండి"}
      </button>
      <div style={{ marginTop: "40px", cursor: "pointer", color: "#3b82f6" }}
           onClick={() => setScreen("home")}>
        {language === "en" ? "Back to Home" : "హోమ్ కి తిరిగి"}
      </div>
    </div>
  );
}

export default CompanionshipScreen;
