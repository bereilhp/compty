import "./globals.css";
import { GeistSans } from "geist/font/sans";

export const metadata = {
  title: "Compty",
  description:
    "Practice CompTIA A+ Core 1 with original questions, instant explanations, and full test mode.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
