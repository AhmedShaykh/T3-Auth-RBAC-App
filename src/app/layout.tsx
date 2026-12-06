import { Suspense } from "react";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "@/components/ui/sonner";
import { Inter } from "next/font/google";
import type { Metadata } from "next";
import { auth } from "../../auth";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "T3 Stack RBAC Auth Application",
  description: "T3 Stack RBAC (Role-Based Access Control) Authentication Application",
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg"
  }
};

async function AuthSessionProvider({ children }: { children: React.ReactNode }) {

  const session = await auth();

  return (
    <SessionProvider session={session}>
      {children}
    </SessionProvider>
  )
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} min-h-screen flex flex-col font-sans`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Suspense fallback={null}>
            <AuthSessionProvider>
              <Toaster />
              {children}
            </AuthSessionProvider>
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  )
};