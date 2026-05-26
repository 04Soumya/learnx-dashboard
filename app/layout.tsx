import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "LearnX Dashboard",
  description:
    "Premium learning analytics dashboard built with Next.js, Tailwind CSS, Framer Motion, and Supabase.",

  keywords: [
    "Next.js",
    "Dashboard",
    "Supabase",
    "Tailwind CSS",
    "Framer Motion",
    "Analytics Dashboard",
    "Learning Platform",
  ],

  authors: [
    {
      name: "Soumya Joshi",
    },
  ],

  creator: "Soumya Joshi",

  themeColor: "#0A0A0F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (

    <html lang="en">

      <body>

        {children}

      </body>

    </html>
  );
}