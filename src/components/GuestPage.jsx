import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function GuestPage() {
  const [text, setText] = useState("");
  const [name, setName] = useState("");

  const submitWish = async () => {
    if (!text) return alert("Write something 😒");

    try {
      await addDoc(collection(db, "wishes"), {
        text,
        name: name || "Anonymous",
        revealed: false,
        time: new Date().toLocaleString(),
      });

      alert("Wish sent 💖");
      setText("");
      setName("");
    } catch (err) {
      console.error(err);
      alert("Error sending wish 😢");
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Leave a Wish 💌</h2>

      <textarea
        placeholder="Write your message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          width: "300px",
          height: "100px",
          padding: "10px",
          borderRadius: "10px",
          marginBottom: "10px",
        }}
      />

      <br />

      <input
        placeholder="Your name (hidden 👀)"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "10px",
          marginBottom: "10px",
        }}
      />

      <br />

      <button
        onClick={submitWish}
        style={{
          padding: "10px 20px",
          borderRadius: "20px",
          background: "linear-gradient(135deg, #ec4899, #8b5cf6)",
          border: "none",
          color: "white",
          cursor: "pointer",
        }}
      >
        Send 💖
      </button>
    </div>
  );
}