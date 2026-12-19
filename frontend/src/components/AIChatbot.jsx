import { useState, useRef, useEffect } from "react";
import API from "../api/api";
import {
  FaRobot,
  FaTimes,
  FaPaperPlane,
  FaCalendarCheck,
  FaUserMd,
  FaHospital,
  FaPhone
} from "react-icons/fa";

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello 👋 I'm MediCare AI Assistant. How can I help you today?"
    }
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentMessage = message;
    setMessage("");
    setLoading(true);

    try {
      const res = await API.post("/ai/chat", {
        message: currentMessage
      });

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: res.data.reply
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Unable to process request."
        }
      ]);
    }

    setLoading(false);
  };

  const quickMessage = async (text) => {
    const userMessage = {
      sender: "user",
      text
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const res = await API.post("/ai/chat", {
        message: text
      });

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: res.data.reply
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Unable to process request."
        }
      ]);
    }

    setLoading(false);
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-gradient-to-r from-cyan-600 to-blue-700 text-white shadow-2xl flex items-center justify-center text-2xl z-50 hover:scale-110 transition"
        >
          <FaRobot />
        </button>
      )}

      {open && (
        <div className="fixed bottom-6 right-6 w-[390px] h-[650px] bg-white rounded-3xl shadow-2xl overflow-hidden z-50 border border-gray-200">

          {/* HEADER */}
          <div className="bg-gradient-to-r from-cyan-600 to-blue-700 text-white p-5 flex justify-between items-center">

            <div className="flex items-center gap-3">

              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <FaRobot size={20} />
              </div>

              <div>
                <h3 className="font-bold">
                  MediCare AI Assistant
                </h3>

                <p className="text-xs opacity-90">
                  Online Healthcare Support
                </p>
              </div>

            </div>

            <button
              onClick={() => setOpen(false)}
              className="hover:bg-white/20 p-2 rounded-full"
            >
              <FaTimes />
            </button>

          </div>

          {/* CHAT AREA */}
          <div className="h-[430px] overflow-y-auto p-4 bg-slate-50 space-y-4">

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm whitespace-pre-wrap ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-white shadow border"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="bg-white shadow border rounded-2xl p-3 w-fit text-sm">
                Typing...
              </div>
            )}

            <div ref={messagesEndRef}></div>

          </div>

          {/* QUICK ACTIONS */}
          <div className="px-3 py-3 border-t bg-white">

            <div className="flex flex-wrap gap-2">

              <button
                onClick={() => quickMessage("book appointment")}
                className="flex items-center gap-2 text-xs bg-cyan-100 text-cyan-700 px-3 py-2 rounded-full hover:bg-cyan-200"
              >
                <FaCalendarCheck />
                Appointment Help
              </button>

              <button
                onClick={() => quickMessage("heart pain")}
                className="flex items-center gap-2 text-xs bg-blue-100 text-blue-700 px-3 py-2 rounded-full hover:bg-blue-200"
              >
                <FaUserMd />
                Doctor Suggestion
              </button>

              <button
                onClick={() => quickMessage("hospital timing")}
                className="flex items-center gap-2 text-xs bg-green-100 text-green-700 px-3 py-2 rounded-full hover:bg-green-200"
              >
                <FaHospital />
                Hospital Timing
              </button>

              <button
                onClick={() => quickMessage("contact")}
                className="flex items-center gap-2 text-xs bg-orange-100 text-orange-700 px-3 py-2 rounded-full hover:bg-orange-200"
              >
                <FaPhone />
                Contact Info
              </button>

            </div>

          </div>

          {/* INPUT */}
          <div className="p-3 border-t bg-white flex gap-2">

            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && sendMessage()
              }
              placeholder="Ask your healthcare question..."
              className="flex-1 border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />

            <button
              onClick={sendMessage}
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-5 rounded-xl transition"
            >
              <FaPaperPlane />
            </button>

          </div>

        </div>
      )}
    </>
  );
}