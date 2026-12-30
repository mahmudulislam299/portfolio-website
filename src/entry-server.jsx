import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

// Build-time render of the page (see scripts/prerender.js), so the main text is
// in the HTML before any JavaScript runs.
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
