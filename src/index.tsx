import React from "react";
import ReactDOM from "react-dom/client";
import "primeicons/primeicons.css";

import App from "./App";
import "./index.css";
import { restoreWindowGlobals } from "./utils/restoreWindowGlobals";
restoreWindowGlobals();

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
