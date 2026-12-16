import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "VortexVision", template: "%s | VortexVision" },
  description: "VORTEX UI, o design system da VortexVision.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="dark">
      <body>{children}</body>
    </html>
  );
}
