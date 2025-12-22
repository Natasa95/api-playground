import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ApiPlayground from "@api-playground/ApiPlayground.tsx";
import ApiPlaygroundContextProvider from "@context/ApiPlaygroundContextProvider.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ApiPlaygroundContextProvider>
      <ApiPlayground />
    </ApiPlaygroundContextProvider>
  </StrictMode>
);
