import type { Metadata } from "next";
import "@fontsource-variable/figtree";
import "./globals.css";
import { ChatWidget, Footer, Header } from "@/components/chrome";
import { PublicOnly } from "@/components/action-form";
import { GetCareProvider } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: `${site.name} - Care at home, wherever home is`, template: `%s - ${site.name}` },
  description: "Home care, nursing and therapy arranged around your family.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth"><body>
      <a href="#main" className="sr-only z-50 bg-white p-3 text-navy focus:not-sr-only focus:fixed">Skip to content</a>
      <GetCareProvider><PublicOnly><Header /></PublicOnly><main id="main">{children}</main><PublicOnly><Footer /><ChatWidget /></PublicOnly></GetCareProvider>
    </body></html>
  );
}
