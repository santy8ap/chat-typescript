"use client";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState<string>(""); // 💬 mensaje personalizado
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    const connect = () => {
      ws.current = new WebSocket("ws://localhost:3001");

      ws.current.onopen = () => {
        console.log("🟢 Conectado al servidor WebSocket");
        setMessages((prev) => [...prev, "✅ Conectado al servidor"]);
      };

      ws.current.onmessage = (event) => {
        setMessages((prev) => [...prev, `🧠 ${event.data}`]);
      };

      ws.current.onclose = () => {
        console.log("🔴 Desconectado del servidor");
        setMessages((prev) => [...prev, "⚠️ Desconectado. Reintentando..."]);
        setTimeout(connect, 3000);
      };

      ws.current.onerror = (event: Event) => {
        console.warn("⚠️ Error en conexión WebSocket:", event.type);
      };
    };

    connect();
    return () => ws.current?.close();
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return; // evitar mensajes vacíos
    ws.current?.send(input);
    setMessages((prev) => [...prev, `📤 Tú: ${input}`]);
    setInput("");
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 flex flex-col items-center justify-center p-6 text-white">
      <h1 className="text-3xl font-bold mb-6 text-center">
        💬 Chat en Tiempo Real con WebSocket
      </h1>

      <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-6 w-full max-w-md">
        {/* Mensajes */}
        <div className="h-72 overflow-y-auto border border-white/20 rounded-xl p-4 bg-black/30 text-sm mb-4">
          {messages.length === 0 ? (
            <p className="text-gray-400">Esperando mensajes...</p>
          ) : (
            messages.map((m, i) => (
              <p
                key={i}
                className={`mb-1 ${
                  m.startsWith("📤 Tú") ? "text-blue-400" : "text-gray-100"
                }`}
              >
                {m}
              </p>
            ))
          )}
        </div>

        {/* Input y botón */}
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Escribe tu mensaje..."
            className="flex-1 p-2 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
          />
          <button
            onClick={sendMessage}
            className="bg-blue-600 hover:bg-blue-700 transition-colors px-4 py-2 rounded-xl font-semibold text-white"
          >
            Enviar 🚀
          </button>
        </div>
      </div>
    </div>
  );
}
