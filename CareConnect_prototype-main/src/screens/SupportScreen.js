import React from "react";

function SupportScreen({ setScreen, language }) {
  const myNumber = "+91-9876543210";

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "60px 20px", textAlign: "center" }}>
      <h2 style={{ fontSize: "36px", marginBottom: "30px" }}>
        {language === "en" ? "24/7 Support" : "24/7 సహాయం"}
      </h2>
      <p style={{ fontSize: "20px", lineHeight: "1.8", marginBottom: "30px" }}>
        {language === "en"
          ? "Our friendly support team is available at any time to assist seniors with any queries or help required."
          : "మా స్నేహపూర్వక సపోర్ట్ టీమ్ ఎల్లప్పుడూ వృద్ధులకు అవసరమైన సహాయం లేదా ప్రశ్నలకు అందుబాటులో ఉంది."}
      </p>
      <button
        onClick={() => window.location.href = `tel:${myNumber}`}
        style={{ padding: "20px 40px", borderRadius: "12px", border: "none", backgroundColor: "#3b82f6", color: "white", fontSize: "20px", cursor: "pointer" }}
      >
        {language === "en" ? "📞 Call Support" : "📞 కాల్ చేయండి"}
      </button>
      <div style={{ marginTop: "40px", cursor: "pointer", color: "#3b82f6" }}
           onClick={() => setScreen("home")}>
        {language === "en" ? "Back to Home" : "హోమ్ కి తిరిగి"}
      </div>
    </div>
  );
}

export default SupportScreen;
