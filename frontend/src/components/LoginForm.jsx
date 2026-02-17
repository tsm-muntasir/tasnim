import React, { useState } from "react";
import { login } from "../api/client";

export default function LoginForm({ onLoggedIn, errorMessage = "" }) {
  const [email, setEmail] = useState("admin@erp.local");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      onLoggedIn();
    } catch (err) {
      setError(err?.response?.data?.detail || "Login failed");
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: 420 }}>
      <h3 className="mb-3">Garments ERP Login</h3>
      <form onSubmit={handleSubmit} className="card p-3 shadow-sm">
        <input className="form-control mb-2" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input
          className="form-control mb-2"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        {error || errorMessage ? <div className="alert alert-danger py-1">{error || errorMessage}</div> : null}
        <button className="btn btn-primary">Sign In</button>
      </form>
    </div>
  );
}
