import { useState } from "react";
import axios from "axios";

function App() {
  const [text, setText] = useState("");
  const [out, setOut] = useState("");
  const [loading, setLoading] = useState(false);

  const send = async () => {
    try {
      setLoading(true);
      const res = await axios.post("/chat", { text });
      setOut(JSON.stringify(res.data, null, 2));
    } catch (err) {
      setOut(
        JSON.stringify(
          {
            message: err.message,
            response: err.response?.data || null
          },
          null,
          2
        )
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f7fb",
        padding: "40px 20px",
        fontFamily: "Inter, Arial, sans-serif"
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: "#ffffff",
          borderRadius: "16px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
          padding: "32px"
        }}
      >
        <h1 style={{ marginTop: 0, marginBottom: "8px", color: "#1f2937" }}>
          AI CRM Ultra Dashboard
        </h1>
        <p style={{ marginTop: 0, color: "#6b7280" }}>
          Log HCP interactions and get AI-generated insights.
        </p>

        <div style={{ marginTop: "24px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "10px",
              fontWeight: "600",
              color: "#374151"
            }}
          >
            Interaction Notes
          </label>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter doctor interaction details here..."
            style={{
              width: "100%",
              minHeight: "160px",
              border: "1px solid #d1d5db",
              borderRadius: "12px",
              padding: "14px",
              fontSize: "15px",
              outline: "none",
              resize: "vertical",
              boxSizing: "border-box"
            }}
          />
        </div>

        <div style={{ marginTop: "18px" }}>
          <button
            onClick={send}
            disabled={loading}
            style={{
              background: loading ? "#93c5fd" : "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "10px",
              padding: "12px 20px",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer"
            }}
          >
            {loading ? "Processing..." : "Ask AI Agent"}
          </button>
        </div>

        <div
          style={{
            marginTop: "28px",
            background: "#111827",
            color: "#f9fafb",
            borderRadius: "12px",
            padding: "20px"
          }}
        >
          <h3 style={{ marginTop: 0 }}>AI Response</h3>
          <pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>{out}</pre>
        </div>
      </div>
    </div>
  );
}

export default App;