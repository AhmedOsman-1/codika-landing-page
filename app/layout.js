import { Instrument_Serif, Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
    variable: "--font-manrope",
    subsets: ["latin"],
});

const playfair = Playfair_Display({
    variable: "--font-playfair",
    subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
    variable: "--font-instrument-serif",
    subsets: ["latin"],
     weight: "400",
});

export const metadata = {
    title: "CreaBoost",
    description:
        "CreaBoost is a platform for creating and managing your business.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body
                className={`bg-[#FCFCFC] ${manrope.variable} ${playfair.variable} ${instrumentSerif.variable}`}>
                {children}
            </body>
        </html>
    );
}
