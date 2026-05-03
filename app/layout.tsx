import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CourseIQ – Predict Course Difficulty Before You Register",
  description: "AI-powered course difficulty predictor. Analyze syllabi, professor history, and student reviews to estimate workload and difficulty scores before registration."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e11e4c20-98cd-4269-801a-f5a7122fd2d5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
