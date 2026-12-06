import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Topbar from "@/shared/Topbar";
import Navbar from "@/shared/Navbar";
import Footer from "@/shared/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Maxgensoft - IT Solutions & Services",
  description:
    "Maxgensoft IT services website built with Next.js and Tailwind CSS",
};

const RootLayout = ({ children }) => {
  return (
    <html lang="en">
      <body
        className={`${jakarta.variable} ${inter.variable} font-sans antialiased`}
      >
        <Topbar />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;
