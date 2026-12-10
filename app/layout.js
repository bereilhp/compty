import "./globals.css";

export const metadata = {
  title: "Compty",
  description:
    "Practice CompTIA A+ Core 1 with original questions, instant explanations, and full test mode.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
