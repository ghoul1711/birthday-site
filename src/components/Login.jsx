import { useState } from "react";

const images = [
  "/side/side1.jpg",
  "/side/side2.jpg",
  "/side/side3.jpg",
];

export default function Login({ onLogin, onGuest }) {
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (password === "171104") onLogin(true);
    else alert("Wrong password 😝");
  };

  return (
    <div style={{
      height: "100vh",
      width: "100vw",
      position: "relative",
      overflow: "hidden",
      background: "black",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>

      {/* LEFT STRIP */}
      <div style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: "90px",
        height: "100%",
        overflow: "hidden"
      }}>
        <div className="scroll-up">
          {[...images, ...images].map((img, i) => (
            <img key={i} src={img} style={{
              width: "90px",
              height: "160px",
              objectFit: "cover",
              display: "block",
              opacity: 0.6
            }} />
          ))}
        </div>
      </div>

      {/* RIGHT STRIP */}
      <div style={{
        position: "absolute",
        right: 0,
        top: 0,
        width: "90px",
        height: "100%",
        overflow: "hidden"
      }}>
        <div className="scroll-down">
          {[...images, ...images].map((img, i) => (
            <img key={i} src={img} style={{
              width: "90px",
              height: "160px",
              objectFit: "cover",
              display: "block",
              opacity: 0.6
            }} />
          ))}
        </div>
      </div>

      {/* CENTER LOGIN */}
      <div style={{
        zIndex: 10,
        background: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(15px)",
        padding: "30px",
        borderRadius: "20px",
        textAlign: "center",
        width: "320px",
        color: "white"
      }}>

        <h2 style={{ marginBottom: "10px" }}>🎂 Birthday Portal</h2>
        <p style={{ fontSize: "14px", marginBottom: "20px", color: "#ccc" }}>
          Only one person can enter 👀
        </p>

        {/* PASSWORD INPUT */}
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "10px",
            border: "none",
            marginBottom: "15px"
          }}
        />

        {/* LOGIN BUTTON */}
        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "20px",
            background: "linear-gradient(to right, #ec4899, #8b5cf6)",
            border: "none",
            color: "white",
            cursor: "pointer"
          }}
        >
          Enter ✨
        </button>

        {/* DIVIDER */}
        <div style={{
          margin: "20px 0",
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }}>
          <div style={{ flex: 1, height: "1px", background: "#555" }} />
          <span style={{ fontSize: "12px", color: "#aaa" }}>or</span>
          <div style={{ flex: 1, height: "1px", background: "#555" }} />
        </div>

        {/* GUEST BUTTON */}
        <button
          onClick={onGuest}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "20px",
            background: "rgba(255,255,255,0.15)",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "white",
            cursor: "pointer",
            transition: "0.3s"
          }}
        >
          Continue as Guest 💌
        </button>

      </div>

      {/* CSS ANIMATION */}
      <style>{`
        .scroll-up {
          animation: scrollUp 10s linear infinite;
        }

        .scroll-down {
          animation: scrollDown 10s linear infinite;
        }

        @keyframes scrollUp {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }

        @keyframes scrollDown {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }
      `}</style>

    </div>
  );
}