/**
 * Root Layout
 * Responsibility: Main application layout wrapper with Redux Provider
 */

import { Inter } from "next/font/google";
import { ReduxProvider } from "@/store/ReduxProvider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "App Template - Redux",
  description: "Next.js starter template with Redux Toolkit & RTK Query",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
