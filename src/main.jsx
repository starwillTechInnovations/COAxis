import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { initAnalytics } from "./utils/analytics.js";
import "./styles/global.css";
import "./styles/navbar.css";
import "./styles/home.css";
import "./styles/products.css";
import "./styles/applications.css";
import "./styles/responsive.css";

initAnalytics();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
