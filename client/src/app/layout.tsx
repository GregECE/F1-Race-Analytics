import "./globals.css";
import Header from "../../components/Header";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Blog",
  description: "My Blog for Lab4",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <Nav />
        <main style={{ padding: "1rem" }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
