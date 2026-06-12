import React from "react";
import VoiceCommand from "../components/VoiceCommand";
import UserGuide from "../components/UserGuide";

function HomeScreen({ setScreen, language, setLanguage }) {
  const features = [
    { key: "medical", icon: "🩺", title: { en: "Medical Assistance", te: "వైద్య సహాయం" }, desc: { en: "Access hospitals, clinics, and ambulance services.", te: "హాస్పిటల్స్, క్లినిక్స్ మరియు అంబులెన్స్ సేవలను పొందండి." } },
    { key: "homeVisit", icon: "🏠", title: { en: "Home Visit", te: "హోమ్ విజిట్" }, desc: { en: "Request a doctor or nurse at your home.", te: "డాక్టర్ లేదా నర్స్‌ను మీ ఇంటికి రిక్వెస్ట్ చేయండి." } },
    { key: "emergency", icon: "⚠️", title: { en: "Emergency Alerts", te: "అత్యవసర హెచ్చరికలు" }, desc: { en: "Send instant emergency alerts.", te: "తక్షణ అత్యవసర హెచ్చరికలు పంపండి." } },
    { key: "support", icon: "📞", title: { en: "Support", te: "సహాయం" }, desc: { en: "24/7 assistance for any issue.", te: "ఏదైనా సమస్య కోసం 24/7 సహాయం." } },
    { key: "companionship", icon: "🤝", title: { en: "Companionship", te: "సహచరుడు" }, desc: { en: "Connect with friendly companions.", te: "స్నేహపూర్వక సహచరులతో కనెక్ట్ అవ్వండి." } }
  ];

  const speakFeature = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "en" ? "en-IN" : "te-IN";
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px" }}>

      {/* Navbar & Language Switch */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
        <div style={{ fontSize: "28px", fontWeight: "bold" }}>CareConnect</div>
        <button
          onClick={() => setLanguage(language === "en" ? "te" : "en")}
          style={{ padding: "5px 10px", cursor: "pointer", borderRadius: "6px" }}
        >
          {language === "en" ? "తెలుగు" : "English"}
        </button>
      </div>

      {/* Voice Assistant */}
      <VoiceCommand setScreen={setScreen} language={language} />

      {/* Hero Section */}
      <div style={{ textAlign: "center", marginBottom: "50px" }}>
        <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>
          {language === "en" ? "Welcome to CareConnect" : "కేర్ కనెక్ట్ కి స్వాగతం"}
        </h1>
        <p style={{ fontSize: "22px", color: "#555" }}>
          {language === "en"
            ? "Making senior care services accessible, simple, and inclusive."
            : "మూఢవయస్కులకు సేవలను సులభంగా, సులభంగా అందించడం."}
        </p>
      </div>

      {/* Feature Cards */}
      <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap", marginBottom: "50px" }}>
        {features.map((f) => (
          <div
            key={f.key}
            onClick={() => {
              setScreen(f.key);
              speakFeature(language === "en" ? f.title.en : f.title.te);
            }}
            style={{
              width: "180px",
              padding: "20px",
              backgroundColor: "#3b82f6",
              color: "white",
              borderRadius: "12px",
              textAlign: "center",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              transition: "transform 0.2s"
            }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
          >
            <div style={{ fontSize: "36px", marginBottom: "10px" }}>{f.icon}</div>
            <div style={{ fontSize: "18px", fontWeight: "bold" }}>
              {language === "en" ? f.title.en : f.title.te}
            </div>
          </div>
        ))}
      </div>

      {/* About Section */}
      <div style={{ backgroundColor: "#e0f2fe", padding: "40px", borderRadius: "12px", marginBottom: "50px", textAlign: "center", lineHeight: "1.8" }}>
        <h2 style={{ fontSize: "32px", marginBottom: "20px" }}>
          {language === "en" ? "About CareConnect" : "కేర్ కనెక్ట్ గురించి"}
        </h2>
        <p>
          {language === "en"
            ? "CareConnect is designed for elderly individuals, especially in rural areas or with limited literacy. Using clear symbols, seniors can access medical assistance, home visits, emergency alerts, and companionship. 24/7 live support ensures help is always just a click away."
            : "కేర్ కనెక్ట్ ప్రత్యేకంగా గ్రామీణ ప్రాంతాలలో లేదా పరిమిత సాక్షరత ఉన్న వృద్ధులకు రూపొందించబడింది. స్పష్టమైన చిహ్నాలను ఉపయోగించి, వారు వైద్య సహాయం, హోమ్ విజిట్లు, అత్యవసర హెచ్చరికలు మరియు సహచర సేవలను పొందవచ్చు. 24/7 ప్రత్యక్ష సహాయం ఎల్లప్పుడూ అందుబాటులో ఉంటుంది."}
        </p>
      </div>

      {/* User Guide */}
      <UserGuide language={language} />

      {/* Footer */}
      <div style={{ textAlign: "center", padding: "20px 0", borderTop: "1px solid #ddd", color: "#777", fontSize: "14px" }}>
        © 2025 CareConnect. All Rights Reserved. | Contact: +91-9848041100
      </div>
    </div>
  );
}

export default HomeScreen;
