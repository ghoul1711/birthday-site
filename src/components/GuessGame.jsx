import { useEffect, useState } from "react";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase";

export default function GuessGame({ role }) {
  const [wishes, setWishes] = useState([]);

  // 🔥 FETCH WISHES
  useEffect(() => {
    const fetchData = async () => {
      const snapshot = await getDocs(collection(db, "wishes"));
      const data = snapshot.docs.map((docItem) => ({
        id: docItem.id,
        ...docItem.data(),
      }));
      setWishes(data);
    };

    fetchData();
  }, []);

  // 🔥 REVEAL NAME
  const reveal = async (id) => {
    await updateDoc(doc(db, "wishes", id), {
      revealed: true,
    });

    // update UI
    setWishes((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, revealed: true } : w
      )
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Guess Who Sent It 🤔</h2>

      {wishes.map((wish) => (
        <div
          key={wish.id}
          style={{
            marginBottom: "20px",
            padding: "15px",
            borderRadius: "15px",
            background: "rgba(255,255,255,0.08)",
          }}
        >
          <p>"{wish.text}"</p>

          {wish.revealed ? (
            <h4>👤 {wish.name}</h4>
          ) : role === "admin" ? (
            <button onClick={() => reveal(wish.id)}>
              Reveal 👀
            </button>
          ) : (
            <p>Guess who 😉</p>
          )}
        </div>
      ))}
    </div>
  );
}