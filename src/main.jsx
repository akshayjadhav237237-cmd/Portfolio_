import "@fontsource-variable/sora";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/space-grotesk";
import "./styles/global.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { initAnalytics } from "./analytics.js";
import { App } from "./App.jsx";
import { markLoaded } from "./state/loading.js";
import { applyPalette } from "./theme/palette.js";
var rootElement = document.getElementById("root");
if (!rootElement) {
  throw Error("#root missing");
}
applyPalette();
initAnalytics();
Promise.all(
  [
    '600 1em "Sora Variable"',
    '400 1em "Plus Jakarta Sans Variable"',
    '600 1em "Plus Jakarta Sans Variable"',
    '400 1em "JetBrains Mono Variable"',
    '600 1em "Space Grotesk Variable"',
  ].map((e) => document.fonts.load(e)),
)
  .catch(() => undefined)
  .finally(() => markLoaded("fonts"));
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
