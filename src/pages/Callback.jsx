// src/pages/Callback.jsx
import { useEffect, useState } from "react";

export default function Callback() {
  const [tokens, setTokens] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const exchangeCode = async () => {
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");
      if (!code) return setError("No code found in URL");

      try {
        const resp = await fetch(import.meta.env.VITE_BACKEND_API, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code }),
        });

        const data = await resp.json();
        if (!resp.ok) throw new Error(data.error || "Exchange failed");

        // Store tokens in localStorage
        localStorage.setItem("tokens", JSON.stringify(data));
        setTokens(data);
        window.history.replaceState({}, document.title, "/");
      } catch (err) {
        setError(err.message);
      }
    };

    exchangeCode();
  }, []);

  if (error) return <p className="text-red-500">Error: {error}</p>;
  if (!tokens) return <p>Exchanging code for tokens...</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold">✅ Logged in successfully!</h2>
      <pre className="bg-gray-100 p-2 mt-2 rounded text-xs overflow-x-auto">
        {JSON.stringify(tokens, null, 2)}
      </pre>
    </div>
  );
}
