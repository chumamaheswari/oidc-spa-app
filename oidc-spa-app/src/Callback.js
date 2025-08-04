// src/Callback.js
import React, { useEffect } from "react";
import { userManager } from "./authConfig";

function Callback() {
  useEffect(() => {
    userManager.signinRedirectCallback()
      .then(() => {
        window.location.href = "/";
      })
      .catch(err => {
        console.error("Callback error:", err);
      });
  }, []);

  return <div>Logging in...</div>;
}

export default Callback;
