import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { AuthProvider } from "@/context/AuthContext";
import { QueryProvider } from "@/components/providers/QueryProvider";
import Topbar from "@/shared/Topbar";
import Navbar from "@/shared/Navbar";
import Footer from "@/shared/Footer";
import NavigationProgress from "@/components/providers/NavigationProgress";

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

const solaimanLipi = localFont({
  src: "../fonts/SolaimanLipi.ttf",
  variable: "--font-bn",
  display: "swap",
});

export const metadata = {
  title: "Maxgensoft - IT Solutions & Services",
  description:
    "Maxgensoft IT services website built with Next.js and Tailwind CSS",
};

const RootLayout = ({ children }) => {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} ${solaimanLipi.variable}`}
    >
      <body className="font-sans antialiased">
        <QueryProvider>
          <AuthProvider>
            <LanguageProvider>
              <NavigationProgress></NavigationProgress>
              <Topbar />
              <Navbar />
              <main>{children}</main>
              <Footer />
            </LanguageProvider>
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
};

export default RootLayout;