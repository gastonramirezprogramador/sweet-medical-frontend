import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./_components/Providers";
import ModalManager from "./_components/ModalManager";
import { ToastProvider } from "@/components/ToastProvider";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata = {
    title: "Sweet Medical - Plataforma de Seguro de la Salud",
    description: "Plataforma de Seguro de la Salud",
    icons: {
        icon: "/favicon.png",
    },
};

export default function RootLayout({ children }) {
    return (
        <html
            lang="es"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
            suppressHydrationWarning
        >
            <body className="bg-background text-foreground antialiased min-h-screen" suppressHydrationWarning>
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[10000] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-white focus:shadow-lg"
                >
                    Saltar al contenido principal
                </a>
                
                <Providers>
                    {children}
                    <ModalManager />
                    <ToastProvider />
                </Providers>
            </body>
        </html>
    );
}