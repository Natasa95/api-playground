import { useContext } from "react";
import { ApiPlaygroundContext } from "@context/ApiPlaygroundContext";

export const useApiPlayground = () => {
  const context = useContext(ApiPlaygroundContext);

  if (!context) {
    throw new Error("useApiPlaygroundContext must be used within ApiPlaygroundContextProvider!");
  }

  return context;
}