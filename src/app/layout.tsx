import type { Metadata } from "next";
import { Young_Serif, Source_Serif_4 } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./skeuo.css";
import "./scenes.css";
import FeedbackRoot from "@/components/feedback-root";
import MotionRoot from "@/components/motion-root";
import { MOTION_GATE } from "@/lib/motion";
import { InlineScript } from "@/components/inline-script";

const display = Young_Serif({
  variable: "--font-young-serif",
  subsets: ["latin"],
  weight: "400",
});

const text = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Lume One - A 35mm film rangefinder, built by hand in Kyoto",
  description:
    "The Lume One is a 35mm film rangefinder with a mechanical shutter, a machined metal body and a Leica M-mount, assembled and calibrated by hand in Kyoto. Pre-orders open March 2027.",
};

export default function RootLayout({
  children,
}: React.PropsWithChildren) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${text.variable} h-full antialiased`}>
      <head>
        {/* the motion gate: decides before first paint whether the cinematic layer runs */}
        <InlineScript html={MOTION_GATE} />
      </head>
      <body className="min-h-full flex flex-col">
        <MotionRoot />
        {children}
        <FeedbackRoot />
      </body>
    </html>
  );
}
