import { useEffect, useState } from "react";
import confetti from "canvas-confetti";

const messages = [
  "This wasn't just a website...",
  "It was made just for you 💖",
  "Every memory matters...",
  "Every person cares...",
  "Happy Birthday 🎂"
];

export default function FinalSequence() {   // ✅ THIS LINE IS IMPORTANT
  const [i, setI] = useState(0);

  useEffect(() => {
    if (i < messages.length - 1) {
      setTimeout(() => setI(i + 1), 2000);
    } else {
      confetti({ particleCount: 200, spread: 100 });
    }
  }, [i]);

  return (
    <div style={{
      height: "100vh",
      background: "black",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <h1>{messages[i]}</h1>

      <audio autoPlay>
        <source src="/final.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
}