import { useState, useEffect } from "react";
import Login from "./components/Login";
import Landing from "./components/Landing";
import GuestPage from "./components/GuestPage";
import GuessGame from "./components/GuessGame";
import ActivityGame from "./components/ActivityGame";
import BirthdayGirl from "./components/BirthdayGirl";
import FinalSequence from "./components/FinalSequence";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("login");
  const [role, setRole] = useState(null);

  // 🔊 CLICK SOUND
  const playClick = () => {
    const audio = new Audio("/click.mp3");
    audio.volume = 0.3;
    audio.play();
  };

  // 🖱 CURSOR GLOW
  useEffect(() => {
    const glow = document.getElementById("cursor-glow");
    const move = (e) => {
      if (!glow) return;
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // LOGIN
  if (!loggedIn) {
    return (
      <Login
        onLogin={() => {
          setLoggedIn(true);
          setRole("admin");
          setPage("landing");
        }}
        onGuest={() => {
          setLoggedIn(true);
          setRole("guest");
          setPage("guest");
        }}
      />
    );
  }

  // LANDING
  if (page === "landing" && role === "admin") {
    return <Landing start={() => setPage("main")} />;
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        textAlign: "center",
        background: "radial-gradient(circle at center, #1e1b4b, #020617)",
        color: "white",
      }}
    >

      {/* CURSOR GLOW */}
      <div
        id="cursor-glow"
        style={{
          position: "fixed",
          width: "200px",
          height: "200px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(236,72,153,0.4), transparent)",
          pointerEvents: "none",
          transform: "translate(-50%, -50%)",
          zIndex: 0,
        }}
      />

      {/* NAVBAR */}
      <div style={{
        position: "fixed",
        top: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        gap: "10px",
        padding: "8px",
        borderRadius: "999px",
        backdropFilter: "blur(15px)",
        background: "rgba(255,255,255,0.08)",
        zIndex: 100
      }}>
        {[
          { name: "Memories", value: "main" },
          { name: "Her 💖", value: "her" },
          { name: "Wish", value: "guest" },
          { name: "Activity", value: "activity" },
          ...(role === "admin"
            ? [
                { name: "Guess", value: "guess" },
                { name: "Final 💖", value: "final" },
              ]
            : []),
        ].map((item) => (
          <button
            key={item.value}
            onClick={() => {
              playClick();
              setPage(item.value);
            }}
            style={{
              padding: "8px 16px",
              borderRadius: "999px",
              border: "none",
              cursor: "pointer",
              color: page === item.value ? "#fff" : "#aaa",
              background: page === item.value
                ? "linear-gradient(135deg, #ec4899, #8b5cf6)"
                : "transparent"
            }}
          >
            {item.name}
          </button>
        ))}
      </div>

      {/* PAGE CONTENT */}
      <div key={page} style={{ marginTop: "100px", animation: "fadeIn 0.6s" }}>

        {page === "main" && (
  <div style={{ display: "flex", justifyContent: "center" }}>

    {/* COLLAGE BOX */}
    <div style={{
      position: "relative",
      width: "480px",
      height: "650px"
    }}>

      <img src="/collage/c1.jpg" style={{ position: "absolute", top: "0px", left: "40px", width: "140px", height: "180px", objectFit: "cover", borderRadius: "12px", transform: "rotate(-10deg)" }} />

      <img src="/collage/c2.jpg" style={{ position: "absolute", top: "60px", right: "20px", width: "160px", height: "200px", objectFit: "cover", borderRadius: "12px", transform: "rotate(8deg)" }} />

      <img src="/collage/c5.jpg" style={{ position: "absolute", top: "10px", right: "140px", width: "120px", height: "160px", objectFit: "cover", borderRadius: "12px", transform: "rotate(-4deg)" }} />

      <img src="/collage/c3.jpg" style={{ position: "absolute", top: "200px", left: "10px", width: "150px", height: "190px", objectFit: "cover", borderRadius: "12px", transform: "rotate(6deg)" }} />

      <img src="/collage/c6.jpg" style={{ position: "absolute", top: "240px", left: "170px", width: "130px", height: "170px", objectFit: "cover", borderRadius: "12px", transform: "rotate(-8deg)" }} />

      <img src="/collage/c7.jpg" style={{ position: "absolute", top: "220px", right: "20px", width: "150px", height: "190px", objectFit: "cover", borderRadius: "12px", transform: "rotate(5deg)" }} />

      <img src="/collage/c4.jpg" style={{ position: "absolute", bottom: "0px", right: "30px", width: "160px", height: "200px", objectFit: "cover", borderRadius: "12px", transform: "rotate(-6deg)" }} />

      <img src="/collage/c8.jpg" style={{ position: "absolute", bottom: "40px", left: "20px", width: "140px", height: "180px", objectFit: "cover", borderRadius: "12px", transform: "rotate(7deg)" }} />

      <img src="/collage/c9.jpg" style={{ position: "absolute", bottom: "120px", left: "200px", width: "120px", height: "160px", objectFit: "cover", borderRadius: "12px", transform: "rotate(-5deg)" }} />

      <img src="/collage/c10.jpg" style={{ position: "absolute", bottom: "10px", left: "150px", width: "130px", height: "170px", objectFit: "cover", borderRadius: "12px", transform: "rotate(3deg)" }} />

      {/* TEXT */}
      <h1 style={{
        position: "absolute",
        top: "280px",
        left: "180px",
        fontSize: "48px",
        opacity: 0.6,
        transform: "rotate(-10deg)"
      }}>
        hbd
      </h1>

    </div>

  </div>
)}
        {page === "her" && <BirthdayGirl />}
        {page === "guest" && <GuestPage />}
        {page === "guess" && role === "admin" && <GuessGame />}
        {page === "activity" && <ActivityGame role={role} />}
        {page === "final" && <FinalSequence />}

      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

    </div>
  );
}