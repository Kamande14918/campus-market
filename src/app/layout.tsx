import "./globals.css";
import Providers from "./providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer"; // Add this import


export const metadata = { title: "Next E-Com", description:"Capstone E-Commerce"};

export default function RootLayout({ children }:{
  children: React.ReactNode
}){
  return(
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <Providers>
          <Navbar />
          <main className="max-w-6xl mx-auto p-6">{children}</main>
          <Footer /> {/* Add Footer here */}
        </Providers>
      </body>
    </html>
  )
}