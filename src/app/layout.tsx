import type { Metadata } from "next";
//@ts-ignore
import "./globals.css";
import { Outfit } from "next/font/google"
import Provider from "./provider";
import { ClerkProvider } from "@clerk/nextjs";
import ConvexClientProvider from "./ConvexClientProvider";

export const metadata: Metadata = {
  title: "AI Trip Planner",
  description: "Plan your next trip with AI assistance",
};

const out = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export default function RootLayout(
  {
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (

    <ClerkProvider>

    <html lang="en">
      <body className={out.className}  cz-shortcut-listen="true">
        <ConvexClientProvider>

        {children}
        </ConvexClientProvider>
      </body>
    </html>
    </ClerkProvider>
  );
}
