import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SupperPass - Meal memberships that make sense",
  description: "Price, launch, and learn from a prepaid meal pass for your restaurant."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
