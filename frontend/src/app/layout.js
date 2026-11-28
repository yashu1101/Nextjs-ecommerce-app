import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Provider from "./provider";
import { ContextProviders } from "@/Context/ContextProviders";
import { Toaster } from "@/components/ui/toast";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  weight: ['100',
    '200',
    '300',
    '400',
    '500',
    '600',
    '700',
    '800',
    '900',

  ],
  subsets: ["latin"],
});

export const metadata = {
  title: "Luxerio - all in one shopping website",
  description: "Luxerio developed by nextjs.",
};

export default function RootLayout({ children }) {
  return (


    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Provider>
          <ContextProviders>

            {children}
          </ContextProviders>
          <Toaster />
        </Provider>
      </body>
    </html>

  );
}
