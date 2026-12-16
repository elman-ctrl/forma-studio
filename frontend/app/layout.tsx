import "./style.css";
export const metadata = {
  title: process.env.NEXT_PUBLIC_SITE_NAME || "FORMA-STUDIO",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
