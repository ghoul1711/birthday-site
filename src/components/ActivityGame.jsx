import { useState, useEffect } from "react";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../firebase";

const activities = [
  "Late night calls ☎️",
  "Fought over stupid things 😤",
  "Shared secrets 🤫",
  "Went on random trips 🚗",
  "Cried together 😢",
  "Laughed uncontrollably 😂",
  "Ignored each other 🙄",
  "Took a T-Break 💪",
  "Talked about dreams 🌟",
  "Sent memes daily 📱",
  "Had Chai with her at Riya ☕",
];

export default function ActivityGame({ role }) {
  const [selected, setSelected] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [allResults, setAllResults] = useState([]);

  // 🔥 LOAD DATA FOR ADMIN (FROM FIREBASE)
  useEffect(() => {
    if (role === "admin") {
      const fetchData = async () => {
        const querySnapshot = await getDocs(collection(db, "activities"));
        const data = querySnapshot.docs.map(doc => doc.data());
        setAllResults(data);
      };

      fetchData();
    }
  }, [role]);

  // SELECT TOGGLE
  const toggle = (item) => {
    if (selected.includes(item)) {
      setSelected(selected.filter((i) => i !== item));
    } else {
      setSelected([...selected, item]);
    }
  };

  // 🔥 SUBMIT TO FIREBASE
  const submit = async () => {
  if (!name) return alert("Enter your name 😤");

  await addDoc(collection(db, "activities"), {
    name,
    selected,
    time: new Date().toLocaleString(),
  });

  setSubmitted(true);
};

  // ================= ADMIN =================
  if (role === "admin") {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Activity Dashboard 📊</h2>

        {allResults.length === 0 ? (
          <p>No submissions yet 😢</p>
        ) : (
          allResults.map((entry, i) => (
            <div key={i} style={{
              marginBottom: "20px",
              padding: "15px",
              borderRadius: "15px",
              background: "rgba(255,255,255,0.08)"
            }}>
              <h3>👤 {entry.name}</h3>
              <p style={{ fontSize: "12px", color: "#aaa" }}>{entry.time}</p>

              {entry.selected.map((item, idx) => (
                <div key={idx}>✔ {item}</div>
              ))}
            </div>
          ))
        )}
      </div>
    );
  }

  // ================= GUEST =================
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>

      <h2>Things You've Done Together 💖</h2>

      {submitted ? (
        <h3>
          Submitted 💌 <br />
          Will be revealed later 😉
        </h3>
      ) : (
        <>
          {/* NAME INPUT */}
          <input
            placeholder="Enter your name 👀"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "10px",
              marginBottom: "15px",
              width: "250px"
            }}
          />

          {/* ACTIVITIES */}
          <div style={{ display: "grid", gap: "10px", maxWidth: "400px", margin: "auto" }}>
            {activities.map((item, i) => {
              const isSelected = selected.includes(item);

              return (
                <div
                  key={i}
                  onClick={() => toggle(item)}
                  style={{
                    padding: "12px",
                    borderRadius: "12px",
                    cursor: "pointer",
                    background: isSelected
                      ? "linear-gradient(135deg, #ec4899, #8b5cf6)"
                      : "rgba(255,255,255,0.08)",
                    color: "#fff",
                    transition: "0.3s",
                    boxShadow: isSelected
                      ? "0 0 20px rgba(236,72,153,0.6)"
                      : "0 0 10px rgba(255,255,255,0.1)"
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected)
                      e.currentTarget.style.boxShadow = "0 0 15px rgba(236,72,153,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected)
                      e.currentTarget.style.boxShadow = "0 0 10px rgba(255,255,255,0.1)";
                  }}
                >
                  {item}
                </div>
              );
            })}
          </div>

          {/* SUBMIT */}
          <button
            onClick={submit}
            style={{
              marginTop: "20px",
              padding: "12px 25px",
              borderRadius: "25px",
              background: "linear-gradient(135deg, #ec4899, #8b5cf6)",
              border: "none",
              color: "white",
              cursor: "pointer"
            }}
          >
            Submit 💖
          </button>
        </>
      )}

    </div>
  );
}