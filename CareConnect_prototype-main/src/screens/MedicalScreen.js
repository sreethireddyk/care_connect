import React from "react";

function MedicalScreen({ setScreen, language }) {
  const myNumber = "+91-9876543210";
  
  // Hospitals and specialties
  const hospitals = language === "en"
    ? [
        { name: "City Hospital", specialty: "Heart, General Medicine" },
        { name: "Green Valley Clinic", specialty: "Pediatrics, General Medicine" },
        { name: "Sunrise Health Center", specialty: "Orthopedics, Physiotherapy" }
      ]
    : [
        { name: "సిటీ హాస్పిటల్", specialty: "హార్ట్, జనరల్ మెడిసిన్" },
        { name: "గ్రీన్ వ్యాలీ క్లినిక్", specialty: "పెడియాట్రిక్స్, జనరల్ మెడిసిన్" },
        { name: "సన్‌రైజ్ హెల్త్ సెంటర్", specialty: "ఆర్థోపెడిక్స్, ఫిజియోథెరపీ" }
      ];

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "60px 20px", textAlign: "center" }}>
      <h2 style={{ fontSize: "36px", marginBottom: "30px" }}>
        {language === "en" ? "Medical Assistance" : "వైద్య సహాయం"}
      </h2>

      <ul style={{ fontSize: "20px", lineHeight: "2", listStyleType: "none", padding: 0, marginBottom: "40px" }}>
        {hospitals.map((h, idx) => (
          <li key={idx} style={{ backgroundColor: "#f0f9ff", padding: "15px 20px", borderRadius: "12px", marginBottom: "15px", textAlign: "left" }}>
            🏥 <strong>{h.name}</strong> - {h.specialty}
          </li>
        ))}
      </ul>

      <button
        onClick={() => window.location.href = `tel:${myNumber}`}
        style={{
          padding: "20px 40px",
          borderRadius: "12px",
          border: "none",
          backgroundColor: "#ef4444",
          color: "white",
          fontSize: "20px",
          cursor: "pointer"
        }}
      >
        {language === "en" ? "🚑 Call Ambulance" : "🚑 అంబులెన్స్ కాల్"}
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

export default MedicalScreen;
