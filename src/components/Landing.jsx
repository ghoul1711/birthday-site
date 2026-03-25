import { useEffect, useState } from "react";

export default function Landing({ start }) {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const target = new Date("2026-12-20T00:00:00"); // 🔥 CHANGE DATE

    const interval = setInterval(() => {
      const now = new Date();
      const diff = target - now;

      if (diff <= 0) {
        setTimeLeft("It's her birthday 🎉");
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);

      setTimeLeft(`${days}d ${hours}h ${minutes}m`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      height: "100vh",
      width: "100vw",
      background: "#1a1325",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
      color: "white"
    }}>

      {/* BACKGROUND GLOW (replaces collage vibe) */}
      <div style={{
        position: "absolute",
        width: "500px",
        height: "500px",
        background: "pink",
        filter: "blur(150px)",
        opacity: 0.2,
        top: "-100px"
      }} />

      <div style={{
        position: "absolute",
        width: "400px",
        height: "400px",
        background: "purple",
        filter: "blur(150px)",
        opacity: 0.2,
        bottom: "-100px"
      }} />

      {/* MAIN CONTENT */}
      <div style={{
        textAlign: "center",
        zIndex: 10,
        animation: "fadeIn 1s"
      }}>

        <h1 style={{
          fontSize: "48px",
          marginBottom: "20px",
          background: "linear-gradient(135deg, #ec4899, #8b5cf6)",
          WebkitBackgroundClip: "text",
          color: "transparent"
        }}>
          Something special is coming 💖
        </h1>

        <h2 style={{
          fontSize: "36px",
          marginBottom: "30px"
        }}>
          {timeLeft}
        </h2>

        <button
          onClick={start}
          style={{
            padding: "14px 30px",
            borderRadius: "30px",
            background: "linear-gradient(135deg, #ec4899, #8b5cf6)",
            border: "none",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
            boxShadow: "0 0 20px rgba(236,72,153,0.5)"
          }}
        >
          Enter 🎁
        </button>

      </div>

      {/* FLOATING HEARTS */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: Math.random() * 100 + "vw",
            bottom: "-20px",
            animation: `floatUp ${5 + Math.random() * 5}s linear infinite`,
            opacity: 0.2
          }}
        >
          💖
        </div>
      ))}

      {/* ANIMATIONS */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes floatUp {
          0% { transform: translateY(0); opacity: 0.2; }
          100% { transform: translateY(-110vh); opacity: 0; }
        }
      `}</style>

    </div>
  );
}