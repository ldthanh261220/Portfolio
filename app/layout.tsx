import Header from "@/app/ui/Header"; // hoặc "@/app/ui/header" nếu bạn để trong app/ui
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50">
        <Header />
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}

export const experimental_ppr = true;
