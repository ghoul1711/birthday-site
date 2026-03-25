import confetti from "canvas-confetti";
import { useEffect, useState } from "react";

export default function GuessGame() {
  const [wishes, setWishes] = useState([]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("wishes")) || [];
    setWishes(data);
  }, []);

  if (wishes.length === 0) {
    return <p>No wishes yet 😢</p>;
  }

  const current = wishes[index];

  return (
    <div className="text-center p-6">

      <h2 className="text-2xl mb-4">Guess Who Wrote This 🤔</h2>

     <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-white/20">
        <p className="text-lg mb-4">{current.text}</p>

        {!revealed ? (
          <button
  onClick={() => {
    setRevealed(true);

    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
    });
  }}
  className="bg-pink-400 px-4 py-2 rounded hover:scale-110"
>
  Reveal 💖
</button>
        ) : (
          <p className="font-bold text-xl">
            {current.name || "Anonymous"} 🎉
          </p>
        )}
      </div>

      <button
        onClick={() => {
          setIndex((prev) => (prev + 1) % wishes.length);
          setRevealed(false);
        }}
        className="mt-4 bg-purple-400 px-4 py-2 rounded"
      >
        Next →
      </button>

    </div>
  );
}