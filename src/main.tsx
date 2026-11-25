import { createRoot } from "react-dom/client";
import { App } from "./app";
import "./index.css";

const root = document.querySelector("#root");

if (!root) {
  throw new Error("root not found");
}

createRoot(root).render(<App />);
