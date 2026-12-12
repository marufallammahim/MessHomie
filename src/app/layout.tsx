import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MeesHomie — Your shared living space",
  description: "A clearer, fairer way to manage shared living."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
