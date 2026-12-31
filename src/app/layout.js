import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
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

// Queues intempt.* calls made before the SDK has loaded.
const intemptStub = `
(function () {
  if (window.intempt) return;
  var queue = [], pending = [];
  var methods = ['identify','group','track','record','consent',
                 'productAdd','productOrdered','productView','logOut',
                 'optIn','optOut','isUserOptIn','recommendation','search'];
  var stub = { _isStub: true, _queue: queue, _pendingPromises: pending };
  methods.forEach(function (m) {
    stub[m] = function () {
      var args = [].slice.call(arguments);
      if (m === 'recommendation' || m === 'search') {
        return new Promise(function (resolve, reject) {
          pending.push({ resolve: resolve, reject: reject });
          queue.push({ method: m, args: args });
        });
      }
      queue.push({ method: m, args: args });
    };
  });
  window.intempt = stub;
})();
`;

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
        <Script id="intempt-stub" strategy="beforeInteractive">
          {intemptStub}
        </Script>
        <Script
          src="https://cdn.intempt.com/v1/zceekz6fm54qz8h4hyxjv2zh"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
