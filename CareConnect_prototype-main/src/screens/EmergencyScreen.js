import React from "react";

function EmergencyScreen({ setScreen, language }) {
  const myNumber = "+91-9876543210";

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "60px 20px", textAlign: "center" }}>
      <h2 style={{ fontSize: "36px", marginBottom: "30px" }}>
        {language === "en" ? "Emergency Alerts" : "అత్యవసర హెచ్చరికలు"}
      </h2>
      <p style={{ fontSize: "20px", lineHeight: "1.8", marginBottom: "30px" }}>
        {language === "en"
          ? "For any sudden medical or safety emergency, call immediately using the number below."
          : "ఎలాంటి అనుకోని వైద్య లేదా భద్రత అత్యవసర పరిస్థితుల కోసం, క్రింద ఇచ్చిన నంబర్ ను వెంటనే కాల్ చేయండి."}
      </p>
      <button
        onClick={() => window.location.href = `tel:${myNumber}`}
        style={{ padding: "20px 40px", borderRadius: "12px", border: "none", backgroundColor: "#ef4444", color: "white", fontSize: "20px", cursor: "pointer" }}
      >
        {language === "en" ? "📞 Call Emergency" : "📞 అత్యవసరానికి కాల్ చేయండి"}
      </button>
      <div style={{ marginTop: "40px", cursor: "pointer", color: "#3b82f6" }}
           onClick={() => setScreen("home")}>
        {language === "en" ? "Back to Home" : "హోమ్ కి తిరిగి"}
      </div>
    </div>
  );
}

export default EmergencyScreen;
