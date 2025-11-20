import "./globals.css";
import Header from "../../components/Header";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import type { Metadata } from "next";
import QuoteFooter from "../../components/QuotesFooter";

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
      <body className="font-body bg-[#0d0d0d] text-[#f5f5f5] leading-relaxed">
        <Header />
        <Nav />
        <main className="p-4">{children}</main>
        <QuoteFooter />
        <Footer />
      </body>
    </html>
  );
}
