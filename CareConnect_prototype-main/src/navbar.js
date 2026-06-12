export default function Navbar({ setScreen }) {
  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 30px",
    backgroundColor: "#3b82f6",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 1000
  };

  const linkStyle = {
    marginLeft: "20px",
    cursor: "pointer",
    fontSize: "18px",
    fontWeight: "bold"
  };

  return (
    <div style={navStyle}>
      <div style={{fontSize: "24px", fontWeight: "bold"}}>CareConnect</div>
      <div>
        <span style={linkStyle} onClick={() => setScreen("home")}>Home</span>
        <span style={linkStyle} onClick={() => setScreen("services")}>Services</span>
        <span style={linkStyle} onClick={() => setScreen("emergency")}>Emergency</span>
        <span style={linkStyle} onClick={() => setScreen("support")}>Support</span>
      </div>
    </div>
  );
}
