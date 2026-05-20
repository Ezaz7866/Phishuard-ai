"use client";

import { useState } from "react";

export default function Home() {

  const [email, setEmail] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeEmail = async () => {

    if (!email) return;

    setLoading(true);

    try {

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      setResult(data.result);

    } catch {

      setResult("Error analyzing email.");

    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-10 overflow-x-hidden">

      <div className="max-w-4xl w-full bg-[#111111] border border-green-500 rounded-3xl p-8 overflow-hidden">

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

        <button
          onClick={analyzeEmail}
          className="w-full mt-6 bg-green-500 hover:bg-green-400 text-black font-bold py-4 rounded-2xl text-lg"
        >
          {loading ? "Analyzing..." : "Analyze Email"}
        </button>

        {result && (
          <div className="mt-10 bg-black border border-green-500 rounded-2xl p-6">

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

          </div>
        )}

      </div>

    </main>
  );
}