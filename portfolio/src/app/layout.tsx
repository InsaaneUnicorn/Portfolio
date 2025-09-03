import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MJ's Portfolio",
  description: "Personal website written with React, Next.JS, Typescript, and TailwindCSS + DaisyUI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US">
      <body
        className="bg-primary min-h-screen"
      >
        {children}
      </body>
    </html>
  );
}
