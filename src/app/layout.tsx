import type { Metadata, Viewport } from "next";
import "./globals.css";
import { inter } from "@/app/ui/fonts";
import { UserProvider } from "./context/userContext";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: {
    default: "Virago Spirits | Character Distilled",
    template: "%s | Virago Spirits",
  },
  description: "Discover small-batch spirits, thoughtful craft, and memorable tasting experiences from Virago Spirits.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.className} antialiased`}>
      <body className="min-h-screen w-full min-w-[320px] overflow-x-clip">
        <UserProvider>
          {children}
          <Toaster position="top-right" richColors />
        </UserProvider>
      </body>
    </html>
  );
}