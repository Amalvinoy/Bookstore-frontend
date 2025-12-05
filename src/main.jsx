import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import ContextShare from "./contextShareAPI/ContextShare.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
    <GoogleOAuthProvider clientId="784846842557-fagqnga1d8kgv603ch5ou2iit6h59c86.apps.googleusercontent.com">    
      <ContextShare>
        <App />
      </ContextShare>
    </GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>
);
