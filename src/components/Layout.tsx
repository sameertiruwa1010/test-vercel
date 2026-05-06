import { type ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CookieConsent from "./CookieConsent";
import Analytics from "./Analytics";
import LiveChat from "./LiveChat";

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen flex flex-col">
    <Analytics />
    <Navbar />
    <main className="flex-1 pt-16">{children}</main>
    <Footer />
    <CookieConsent />
    <LiveChat />
  </div>
);

export default Layout;
