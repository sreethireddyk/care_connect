import React from "react";

function HomeVisitScreen({ setScreen, language }) {
  const myNumber = "+91-9876543210";
  
  // Types of home visits
  const visits = language === "en"
    ? [
        { type: "General Checkup", desc: "Routine health check by trained professionals." },
        { type: "Physiotherapy", desc: "Home physiotherapy for mobility and recovery." },
        { type: "Nursing Care", desc: "Professional nursing assistance at home." }
      ]
    : [
        { type: "జనరల్ చెక్అప్", desc: "ప్రశిక్షణ పొందిన సిబ్బందిచే రొటీన్ ఆరోగ్య తనిఖీ." },
        { type: "ఫిజియోథెరపీ", desc: "మోబిలిటీ మరియు రికవరీ కోసం హోమ్ ఫిజియోథెరపీ." },
        { type: "నర్సింగ్ కేర్", desc: "ఇంట్లో ప్రొఫెషనల్ నర్సింగ్ సాయం." }
      ];

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "60px 20px", textAlign: "center" }}>
      <h2 style={{ fontSize: "36px", marginBottom: "30px" }}>
        {language === "en" ? "Home Visits" : "హోమ్ విజిట్"}
      </h2>

      <ul style={{ fontSize: "20px", lineHeight: "2", listStyleType: "none", padding: 0, marginBottom: "40px" }}>
        {visits.map((v, idx) => (
          <li key={idx} style={{ backgroundColor: "#f0f9ff", padding: "15px 20px", borderRadius: "12px", marginBottom: "15px", textAlign: "left" }}>
            🏡 <strong>{v.type}</strong> - {v.desc}
          </li>
        ))}
      </ul>

      <button
        onClick={() => window.location.href = `tel:${myNumber}`}
        style={{
          padding: "20px 40px",
          borderRadius: "12px",
          border: "none",
          backgroundColor: "#3b82f6",
          color: "white",
          fontSize: "20px",
          cursor: "pointer"
        }}
      >
        {language === "en" ? "📞 Book Now" : "📞 వెంటనే బుక్ చేయండి"}
      </button> 

      <div
        style={{ marginTop: "40px", cursor: "pointer", color: "#3b82f6" }}
        onClick={() => setScreen("home")}
      >
        {language === "en" ? "Back to Home" : "హోమ్ కి తిరిగి"}
      </div>
    </div>
  );
}

export default HomeVisitScreen;
