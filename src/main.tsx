import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ClothingRailHeroDemo from "@/components/clothing-rail-demo";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <main>
      <ClothingRailHeroDemo />
    </main>
  </StrictMode>,
);
