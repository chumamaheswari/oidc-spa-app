// src/App.js
import React from "react";
import { userManager } from "./authConfig";

function App() {
  const handleLogin = () => {
    userManager.signinRedirect().catch(err => {
      console.error("Login error:", err);
    });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to DevMinds SPA</h1>
      <button onClick={handleLogin}>Login with Google</button>
    </div>
  );
}

export default App;
