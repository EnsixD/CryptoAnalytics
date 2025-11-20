"use client";

import type React from "react";
import { Analytics } from "@vercel/analytics/next";
import { createContext, useEffect, useState } from "react";
import { NotificationProvider } from "@/components/notification-center";

export const ThemeContext = createContext({
  isDark: true,
  toggleTheme: () => {},
});

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isDark, setIsDark] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme-preference");
    const systemPrefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const shouldBeDark = savedTheme ? savedTheme === "dark" : systemPrefersDark;
    setIsDark(shouldBeDark);
    updateTheme(shouldBeDark);
  }, []);

  const updateTheme = (dark: boolean) => {
    const html = document.documentElement;
    if (dark) {
      html.classList.add("dark");
      localStorage.setItem("theme-preference", "dark");
    } else {
      html.classList.remove("dark");
      localStorage.setItem("theme-preference", "light");
    }
  };

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    updateTheme(newIsDark);
  };

  if (!mounted) {
    return (
      <>
        <Analytics />
      </>
    );
  }

  return (
    <>
      <ThemeContext.Provider value={{ isDark, toggleTheme }}>
        <NotificationProvider>{children}</NotificationProvider>
        <Analytics />
      </ThemeContext.Provider>
    </>
  );
}
