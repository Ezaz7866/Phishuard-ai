"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Home() {

  const [email, setEmail] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [url, setUrl] = useState("");
  const [history, setHistory] = useState<string[]>([]);

  const analyzeEmail = async () => {

    if (!email && !url) return;

    setLoading(true);

    try {

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
       body: JSON.stringify({ email, url }),
      });

      const data = await response.json();

      setResult(data.result);
      setHistory([data.result, ...history].slice(0, 5));

    } catch {

      setResult("Error analyzing email.");

    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-10 overflow-x-hidden">

     <motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="max-w-4xl w-full bg-[#111111] border border-green-500 rounded-3xl p-8 overflow-hidden shadow-[0_0_40px_rgba(0,255,0,0.3)]"
>
        <h1 className="text-5xl font-bold text-green-400 text-center mb-4">
          🛡️ PhishGuard AI
        </h1>

        <p className="text-center text-gray-400 mb-10 text-lg">
          AI-Powered Phishing Email Detection System
        </p>

        <textarea
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Paste suspicious email content here..."
          className="w-full h-64 bg-black border border-green-500 rounded-2xl p-5 text-green-300 outline-none resize-none text-lg"
        />
        <input
  type="text"
  value={url}
  onChange={(e) => setUrl(e.target.value)}
  placeholder="Paste suspicious URL here..."
  className="w-full mt-5 bg-black border border-green-500 rounded-2xl p-5 text-green-300 outline-none text-lg"
/>

     <button
  onClick={analyzeEmail}
  disabled={loading}
  className="w-full mt-6 bg-green-500 hover:bg-green-400 text-black font-bold py-4 rounded-2xl text-lg flex items-center justify-center gap-4"
>
  {loading ? (
    <>
      <div className="w-8 h-8 border-[5px] border-red-500 border-t-transparent rounded-full animate-spin"></div>

      <span className="text-black text-xl font-bold">
        Analyzing...
      </span>
    </>
  ) : (
    "Analyze Email"
  )}
</button>

        {result && (
         <motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.5 }}
  className="mt-10 bg-black border border-green-500 rounded-2xl p-6 shadow-[0_0_25px_rgba(0,255,0,0.2)]"
>

            <h2 className="text-3xl text-green-400 font-bold mb-4">
              Analysis Result
            </h2>

            <div className="text-white text-lg leading-8 break-words whitespace-pre-wrap">
              {result.split(/(?=Risk Score:|Status:|Explanation:)/g).map((item, index) => (
                <p key={index} className="mb-4">
                  {item}
                </p>
              ))}
            </div>

          </motion.div>
        )}
       {history.length > 0 && (
  <div className="mt-10 bg-black border border-green-500 rounded-2xl p-6">

    <h2 className="text-3xl text-green-400 font-bold mb-6">
      Scan History
    </h2>

    <div className="space-y-4">

      {history.map((item, index) => (
        <div
          key={index}
         className="bg-[#111111] border border-green-500 rounded-xl p-4 text-white whitespace-pre-wrap break-words leading-7"
        >
          {item}
        </div>
      ))}

    </div>

  </div>
)}
</motion.div>
    </main>
  );
}