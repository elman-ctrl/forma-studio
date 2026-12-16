"use client";
import { useInteractions } from "../hooks/useInteractions";
export default function Experience({ html }: { html: string }) {
  useInteractions();
  return (
    <div
      style={{ display: "contents" }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
