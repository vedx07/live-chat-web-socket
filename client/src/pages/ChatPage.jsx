import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import socket from "../socket";

const ChatPage = () => {
  const { state } = useLocation();
  const { name } = state;

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.connect();
    socket.emit("join", name);

    socket.on("receive-msg", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socket.on("user-joined", (user) => {
      setMessages((prev) => [
        ...prev,
        { system: true, text: `${user} joined the chat` },
      ]);
    });

    socket.on("user-left", (user) => {
      setMessages((prev) => [
        ...prev,
        { system: true, text: `${user} left the chat` },
      ]);
    });

    return () => socket.disconnect();
  }, [name]);

  const sendMessage = () => {
    if (!message.trim()) return;
    socket.emit("send-msg", message);
    setMessage("");
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-gray-900 via-slate-900 to-black text-white">
      
      <header className="py-3 px-6 bg-white/5 backdrop-blur border-b border-white/10">
        Welcome, {name}
      </header>

      <main className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.map((m, i) =>
          m.system ? (
            <p key={i} className="text-center text-xs text-gray-400">
              🔔 {m.text}
            </p>
          ) : (
            <div key={i} className="bg-gray-800 px-4 py-2 rounded-xl max-w-[70%]">
              <p className="text-xs text-gray-400">{m.username}</p>
              <p>{m.message}</p>
            </div>
          )
        )}
      </main>

      <footer className="p-4 bg-white/5 backdrop-blur border-t border-white/10 flex gap-3">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 p-3 rounded-xl bg-gray-800 outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Type a message..."
        />
        <button
          onClick={sendMessage}
          className="bg-blue-600 hover:bg-blue-700 transition px-6 rounded-xl"
        >
          Send
        </button>
      </footer>
    </div>
  );
};

export default ChatPage;
