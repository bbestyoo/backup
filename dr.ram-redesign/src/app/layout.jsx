import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Dr.Ram",
  description: "Dr.Ram official website",
};

export default function RootLayout({children}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="px-1">

        <Navbar/>
        {children}
        <Footer />
        </div>
        </body>
    </html>
  );
}
