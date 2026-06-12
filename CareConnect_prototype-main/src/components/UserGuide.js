import React, { useState } from "react";

const UserGuide = ({ language }) => {
  const [open, setOpen] = useState(false);

  const guides = [
    {
      icon: "🩺",
      title: { en: "Medical Assistance", te: "వైద్య సహాయం" },
      desc: { en: "Find hospitals, clinics, and ambulance services.", te: "హాస్పిటల్స్, క్లినిక్స్ మరియు అంబులెన్స్ సేవలను కనుగొనండి." }
    },
    {
      icon: "🏠",
      title: { en: "Home Visit", te: "హోమ్ విజిట్" },
      desc: { en: "Request a doctor or nurse to visit your home.", te: "డాక్టర్ లేదా నర్స్‌ను మీ ఇంటికి రిక్వెస్ట్ చేయండి." }
    },
    {
      icon: "⚠️",
      title: { en: "Emergency Alerts", te: "అత్యవసర హెచ్చరికలు" },
      desc: { en: "Send instant emergency alert with one tap.", te: "ఒక టాప్‌తో తక్షణ అత్యవసర హెచ్చరిక పంపండి." }
    },
    {
      icon: "🤝",
      title: { en: "Companionship", te: "సహచరుడు" },
      desc: { en: "Connect with friendly, respectful companions.", te: "స్నేహపూర్వక, గౌరవమైన సహచరులతో కనెక్ట్ అవ్వండి." }
    },
    {
      icon: "📞",
      title: { en: "Support", te: "సహాయం" },
      desc: { en: "Get 24/7 assistance and guidance for any issue.", te: "ఏదైనా సమస్య కోసం 24/7 సహాయం మరియు మార్గనిర్దేశనం పొందండి." }
    }
  ];

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "en" ? "en-IN" : "te-IN";
    window.speechSynthesis.speak(utterance);
  };

  return (
    <>
      {/* User Guide Button */}
      <button
        onClick={() => setOpen(true)}
        style={{
          position: "fixed",
          bottom: "25px",
          right: "25px",
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          padding: "15px",
          borderRadius: "50%",
          fontSize: "22px",
          cursor: "pointer",
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        }}
      >
        ❔
      </button>

      {/* Modal */}
      {open && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "16px",
              padding: "25px",
              width: "350px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            }}
          >
            <h2 style={{ marginBottom: "20px", textAlign: "center" }}>📘 {language === "en" ? "User Guide" : "వినియోగదారు గైడ్"}</h2>

            {guides.map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
                <div style={{ fontSize: "24px", marginRight: "12px" }}>{item.icon}</div>
                <div>
                  <strong>{language === "en" ? item.title.en : item.title.te}</strong>
                  <p style={{ fontSize: "14px", color: "#555" }}>{language === "en" ? item.desc.en : item.desc.te}</p>
                </div>

                {/* Speaker only reads description, no navigation */}
                <button
                  onClick={() => speak(language === "en" ? `${item.title.en}: ${item.desc.en}` : `${item.title.te}: ${item.desc.te}`)}
                  style={{
                    marginLeft: "auto",
                    background: "none",
                    border: "none",
                    fontSize: "20px",
                    cursor: "pointer",
                  }}
                >
                  🔊
                </button>
              </div>
            ))}

            <button
              onClick={() => setOpen(false)}
              style={{
                backgroundColor: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "8px",
                padding: "10px 15px",
                width: "100%",
                cursor: "pointer",
              }}
            >
              {language === "en" ? "Close" : "మూసివేయండి"}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default UserGuide;
