import { createRoot } from "react-dom/client";
import App from "./app/App.tsx";
import "./styles/index.css";

const root = document.getElementById("root")!;
const page = root.dataset.page;
const sitePage = page === "digital-support" || page === "business-matching" || page === "philosophy" ? page : "home";
createRoot(root).render(<App sitePage={sitePage} />);
