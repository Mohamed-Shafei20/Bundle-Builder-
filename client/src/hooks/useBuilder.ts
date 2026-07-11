import { useContext } from "react";
import { BuilderContext } from "../context/BuilderContext";

// Custom Hook
export const useBuilder = () => {
  const context = useContext(BuilderContext);
  if (!context) {
    throw new Error("useBuilder must be used within BuilderProvider");
  }
  return context;
};
