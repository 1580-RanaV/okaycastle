import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LoadingOverlayProvider } from "./components/LoadingOverlay";
import { CartProvider } from "./components/CartProvider";
import CartDrawer from "./components/CartDrawer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "OKAYCASTLE: CASTLE BUILT WARDROBE",
  description:
    "OKAYCASTLE is a small-batch studio crafting casual-luxury layers by hand, released via WhatsApp reservations.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LoadingOverlayProvider>
          <CartProvider>
            {children}
            <CartDrawer />
          </CartProvider>
        </LoadingOverlayProvider>
      </body>
    </html>
  );
}
