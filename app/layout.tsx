import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Robert Anadu | Software & Engineering Portfolio",
  description:
    "Projects spanning full-stack and AI applications, robotics and computer vision, embedded systems, and aerospace engineering.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
