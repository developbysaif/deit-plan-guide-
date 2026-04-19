import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata = {
  title: "VitalScale | Your Health, Personalized",
  description: "Generate personalized diet plans, track your progress, and reach your goals with VitalScale.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} antialiased`}
    >
      <body className="bg-background min-h-screen overflow-x-hidden">
        <div className="flex">
          <Sidebar />
          <main className="flex-1 ml-64 p-8 gradient-bg min-h-screen">
            <div className="max-w-6xl mx-auto">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
