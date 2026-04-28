import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { UserDataProvider } from "./hooks/useUserData";
import { BRAND_LOGO_URL, BRAND_NAME } from "./constants/brand";

function removeFallback() {
  const fb = document.getElementById("boot-fallback");
  if (!fb) return;

  const bootStart = (window as Window & { __bootStart?: number }).__bootStart ?? Date.now();
  const elapsed = Date.now() - bootStart;
  const minVisible = 2500; // keep loader visible at least this long
  const wait = Math.max(0, minVisible - elapsed);

  setTimeout(() => {
    fb.style.transition = "opacity 0.45s ease";
    fb.style.opacity = "0";
    setTimeout(() => fb.remove(), 480);
  }, wait);
}

function mount() {
  const root = document.getElementById("root");
  if (!root) return;

  try {
    createRoot(root).render(
      <StrictMode>
        <UserDataProvider>
          <App />
        </UserDataProvider>
      </StrictMode>
    );
    requestAnimationFrame(() => {
      requestAnimationFrame(() => removeFallback());
    });
  } catch (err) {
    console.error("VINET render error:", err);
    removeFallback();
    root.innerHTML = `
      <div style="background:#0a0a0a;color:#fff;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:system-ui;padding:20px;text-align:center">
        <div style="padding:24px 28px;border:1px solid rgba(255,255,255,.06);border-radius:24px;background:linear-gradient(180deg,rgba(255,255,255,.03),rgba(255,255,255,.015));box-shadow:0 20px 60px rgba(0,0,0,.55)">
          <img src="${BRAND_LOGO_URL}" alt="${BRAND_NAME}" style="height:64px;width:auto;object-fit:contain;margin:0 auto 14px;filter:drop-shadow(0 10px 26px rgba(249,115,22,.35))" />
          <h1 style="font-size:22px;font-weight:900;margin-bottom:10px">${BRAND_NAME}</h1>
          <p style="color:rgba(255,255,255,0.55);margin-bottom:16px;font-size:14px">Terjadi kesalahan. Silakan refresh.</p>
          <button onclick="location.reload()" style="background:linear-gradient(to right,#dc2626,#f97316);color:#fff;border:none;padding:10px 24px;border-radius:12px;font-weight:700;cursor:pointer">Refresh</button>
        </div>
      </div>`;
  }
}

// Wait for DOM to be ready before mounting
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mount);
} else {
  mount();
}
