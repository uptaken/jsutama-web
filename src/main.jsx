import "@/index.css";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "@/App";

// The static head serves crawlers/share previews. React 19 hoists its own head
// tags, so retire the generated tags before mounting to avoid duplicates.
document.head.querySelectorAll('[data-rh="true"]').forEach((tag) => tag.remove());

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
