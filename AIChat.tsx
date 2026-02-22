import { useState } from "react";
import "../styles/AIchat.css";

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"name" | "chat">("name");
  const [name, setName] = useState("");
  const [input, setInput] = useState("");
  const [popup, setPopup] = useState<{ title: string; content: string } | null>(null);
  const [reply, setReply] = useState("");

  const send = async () => {
    if (!input.trim()) return;

    if (step === "name") {
      setName(input);
      setReply(
  `Nice to meet you, ${input} 😊\n\n` +
  `You can type:\n` +
  `skills | projects | education | experience | certifications | achievements | coding | contact`
);
      setStep("chat");
      setInput("");
      return;
    }

    const command = input.toLowerCase();

    const res = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, message: command }),
    });

    const data = await res.json();

    if (data.popup) {
      setPopup(data.popup);
    } else {
      setReply(data.reply);
    }

    setInput("");
  };

  return (
    <>
      {/* Floating Icon */}
      <div className="chat-icon" onClick={() => setOpen(!open)}>
        🤖
      </div>

      {open && (
        <div className="ai-chat">
          <h3>AI Assistant</h3>

          <p className="assistant-text">
            {step === "name" ? "Hi 👋 What’s your name?" : reply}
          </p>

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={step === "name" ? "Enter your name" : "Type command"}
          />

          <button onClick={send}>Send</button>
        </div>
      )}

      {/* POPUP CARD */}
      {popup && (
        <div className="popup-overlay">
          <div className="popup-card">
            <h2>{popup.title}</h2>
            <p>{popup.content}</p>
            <button onClick={() => setPopup(null)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}