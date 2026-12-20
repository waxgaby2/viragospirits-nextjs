import type { Metadata, Viewport } from "next";
import "../globals.css";
import { inter } from "@/app/ui/fonts";
import { Footer } from "../ui/footer";
import { Header } from "../ui/header";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Virago Spirits team for tasting room, event, product, and general enquiries.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function PageLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={`min-h-screen w-full min-w-0 overflow-x-clip bg-[#f5f1eb] text-[#211b18] ${inter.className}`}>
      <Header />
      <main className="w-full min-w-0">{children}</main>
      <Footer />
    </div>
  );
}