import "./globals.css";

export const metadata = {
  title: "LingoLeap — Learn Spanish",
  description: "A playful language-learning experience.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
