import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import "./styles/components.css";
import "./styles/offensive.css";
import "./styles/christmas.css";
import "./styles/halloween.css";
import { printConsoleBanner } from "./lib/console-banner";

printConsoleBanner();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
