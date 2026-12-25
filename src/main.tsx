import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ThemeProvider } from "./context/ThemeProvider.tsx";

const favicon = document.querySelector<HTMLLinkElement>("#favicon");
const darkScheme = window.matchMedia("(prefers-color-scheme: dark)");

function updateFavicon() {
    if (!favicon) return;
    const file = darkScheme.matches ? "favicon-dark.png" : "favicon-light.png";
    favicon.href = `${import.meta.env.BASE_URL}${file}`;
}

updateFavicon();
darkScheme.addEventListener("change", updateFavicon);

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <ThemeProvider>
            <App />
        </ThemeProvider>
    </StrictMode>,
);
