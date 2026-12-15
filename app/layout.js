import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { GeistSans } from "geist/font/sans";

export const metadata = {
  title: "Compty",
  description:
    "Practice CompTIA exams with original questions, instant explanations, and full test mode.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
