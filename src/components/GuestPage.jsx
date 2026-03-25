import { useState } from "react";

export default function GuestPage() {
  const [text, setText] = useState("");
  const [name, setName] = useState("");

  const submitWish = () => {
    if (!text) return alert("Write something 😒");

    const existing = JSON.parse(localStorage.getItem("wishes")) || [];

    const newWish = {
      text,
      name,
    };

    localStorage.setItem("wishes", JSON.stringify([...existing, newWish]));

    alert("Wish sent 💖");
    setText("");
    setName("");
  };

  return (
    <div className="text-center p-6">

      <h2 className="text-2xl mb-4">Leave a Wish 💌</h2>

      <textarea
        placeholder="Write your message..."
        className="border p-2 w-80 mb-3 rounded"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <br />

      <input
        placeholder="Your name (hidden)"
        className="border p-2 rounded mb-3"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />

      <button
        onClick={submitWish}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Send 💖
      </button>

    </div>
  );
}