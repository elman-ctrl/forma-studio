import { useEffect } from "react";
export function useInteractions() {
  useEffect(() => {
    void import("../components/interactions");
  }, []);
}
