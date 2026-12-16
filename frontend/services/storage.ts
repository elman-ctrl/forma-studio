import type { Saved } from "../types";
export function storeSaved(saved: Saved) {
  localStorage.setItem("forma-saved", JSON.stringify([...saved]));
}
