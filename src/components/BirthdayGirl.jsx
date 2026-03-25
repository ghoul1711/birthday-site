import { useState, useEffect } from "react";

export default function BirthdayGirl() {
  const images = [
    "/memories/memory1.jpg",
    "/memories/memory2.jpg",
    "/memories/memory3.jpg",
  ];

  const [i, setI] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setI((prev) => (prev + 1) % images.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ textAlign: "center" }}>

      <h2 style={{ fontSize: "28px", marginBottom: "20px" }}>
        Her 💖
      </h2>

      <img
        src={images[i]}
        style={{
          width: "260px",
          height: "360px",
          objectFit: "cover",
          borderRadius: "20px",
          boxShadow: "0 0 30px rgba(236,72,153,0.4)"
        }}
      />

      <br /><br />

      <audio controls loop>
        <source src="/song.mp3" type="audio/mpeg" />
      </audio>

    </div>
  );
}