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
  // Set the saved theme before first paint to avoid a flash of the wrong theme.
  const noFlash = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();`;

  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlash }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
