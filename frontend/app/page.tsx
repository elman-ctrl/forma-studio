import { readFileSync } from "node:fs";
import Experience from "../components/Experience";
export default function Page() {
  const html = readFileSync("../template/content.html", "utf8");
  return <Experience html={html} />;
}
