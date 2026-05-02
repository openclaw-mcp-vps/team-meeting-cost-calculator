import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MeetingCost — Calculate the Real Cost of Your Meetings",
  description: "Integrate with Google/Outlook calendar and payroll data to see the true dollar cost of every meeting. Optimize your team's time and save money."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="67af8f9f-5049-497d-a04e-b1f47cf84d1a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
