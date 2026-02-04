import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AIChatbot.css";

/* 🧠 MOCK CUSTOMER SUPPORT KNOWLEDGE BASE */
const HELP_DATA = [
  {
    keywords: ["booking", "book", "reservation"],
    reply:
      "You can book trips directly from the Explore section. If a booking fails, please refresh and try again or contact support."
  },
  {
    keywords: ["payment", "refund", "money", "charged"],
    reply:
      "Payments are securely processed. Refunds usually take 5–7 working days depending on your bank."
  },
  {
    keywords: ["cancel", "cancellation"],
    reply:
      "Bookings can be cancelled from your dashboard. Cancellation charges depend on the provider."
  },
  {
    keywords: ["login", "sign in", "account"],
    reply:
      "If you're unable to log in, please check your credentials or reset your password using the Forgot Password option."
  },
  {
    keywords: ["complaint", "issue", "problem", "error"],
    reply:
      "We’re sorry for the inconvenience. Please describe the issue in detail so we can assist you better."
  },
  {
    keywords: ["ai", "guide", "chatbot"],
    reply:
      "I’m TrippiBot 🤖 — your virtual travel assistant, here to help with bookings, destinations, and support."
  },
  {
    keywords: ["contact", "support", "help"],
    reply:
      "You can reach our support team via the Help section. I'm also here to assist you instantly."
  }
];

/* 🧠 SMART RESPONSE ENGINE */
function getMockResponse(userText) {
  const text = userText.toLowerCase();

  for (const item of HELP_DATA) {
    if (item.keywords.some((k) => text.includes(k))) {
      return item.reply;
    }
  }

  return (
    "Thank you for reaching out. Our team is always here to help. Please provide more details so I can assist you better."
  );
}

export default function AIChatbot() {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const send = () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const aiReply = getMockResponse(input);

      setMessages((prev) => [
        ...prev,
        { role: "ai", content: aiReply }
      ]);
    }, 800); // natural delay (feels real)
  };

  return (
    <div className="page">
      <div className="flex ml-20 pt-4 relative bottom-89.5 right-35.5">
        <img
          className="w-17 h-17"
          src="https://img.icons8.com/?size=100&id=YyEbAVyRYrMX&format=png&color=FFD700"
          alt=""
        />
        <h1
          className="pl-2 text-4xl pt-4 text-[rgb(255,223,44)] font-extrabold"
          id="name"
        >
          Tripp<span className="text-white">ify</span>
        </h1>
      </div>

      <div id="box" className="relative right-35 bottom-3.5">
        <button
          className="close-btn relative left-95 text-2xl text-white font-extrabold"
          onClick={() => navigate(-1)}
        >
          ✕
        </button>

        <h2 className="title">
          Trippi<span className="text-white">Bot</span>
        </h2>

        <div id="messages">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`msg ${m.role === "user" ? "user" : "ai"}`}
            >
              {m.content}
            </div>
          ))}
        </div>

        <div id="row">
          <input
            className="myinput"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            onKeyDown={(e) => e.key === "Enter" && send()}
          />
          <button className="mybutton" onClick={send}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
