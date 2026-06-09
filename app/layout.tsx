import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Anime Matchmaker",
  description: "Find your anime twin!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'sans-serif' }}>
        {children}
      </body>
    </html>
  );
}