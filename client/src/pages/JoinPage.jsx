import { useState } from "react";
import { useNavigate } from "react-router-dom";

const JoinPage = () => {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const joinChat = () => {
    if (!name.trim()) return;
    navigate("/chat", { state: { name } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-slate-900 to-black">
      <div className="w-[360px] bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-xl">
        <h1 className="text-2xl font-semibold text-white text-center mb-2">
          Live Chat
        </h1>
        <p className="text-gray-400 text-sm text-center mb-6">
          Enter your name to join
        </p>

        <input
          className="w-full p-3 rounded-lg bg-gray-800 text-white outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Your name"
          onChange={(e) => setName(e.target.value)}
        />

        <button
          onClick={joinChat}
          className="w-full mt-4 bg-blue-600 hover:bg-blue-700 transition text-white py-2 rounded-lg font-medium"
        >
          Join Chat
        </button>
      </div>
    </div>
  );
};

export default JoinPage;
