import type { Metadata } from "next";
import { NavBar } from "@/components/navigation/nav-bar";

import "./globals.css"

export const metadata: Metadata = {
  title: "David Maguire",
  description: "Software Engineer | Full Stack Developer Portfolio",
};

export default function RootLayout({
  children,
}:{
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />
      </head>
      <body>
        <NavBar />
        {children}
      </body>
    </html>
  );
}
