import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";

/* ---------------- LANDING PAGE ---------------- */

function Landing() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Lavendrix AI Platform</h1>
      <p>Enterprise Risk & Intelligence System</p>

      <Link to="/login">
        <button style={{ marginTop: 20 }}>Login</button>
      </Link>
    </div>
  );
}

/* ---------------- LOGIN PAGE ---------------- */

function Login() {
  return (
    <div style={{ padding: 40 }}>
      <h2>Login Page</h2>

      <Link to="/dashboard">
        <button style={{ marginTop: 20 }}>Enter Dashboard</button>
      </Link>
    </div>
  );
}

/* ---------------- USER DASHBOARD ---------------- */

function Dashboard() {
  return (
    <div style={{ padding: 40 }}>
      <h2>User Dashboard</h2>

      <Link to="/industry/fintech">
        <button style={{ marginTop: 20 }}>Go to FinTech</button>
      </Link>
    </div>
  );
}

/* ---------------- FINTECH DASHBOARD ---------------- */

function Fintech() {
  const [result, setResult] = useState(null);

  const runAnalysis = async () => {
    try {
      const response = await fetch("http://localhost:8000/generate-qa", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          session_id: "frontend_session",
          industry: "FinTech",
          question: "How do we improve transaction security?",
          difficulty: "hard"
        })
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>FinTech Dashboard</h2>

      <button onClick={runAnalysis} style={{ marginTop: 20 }}>
        Run Security Analysis
      </button>

      {result && (
        <pre style={{ marginTop: 20, background: "#f4f4f4", padding: 15 }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}

/* ---------------- ROUTING ---------------- */

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/industry/fintech" element={<Fintech />} />
    </Routes>
  );
}