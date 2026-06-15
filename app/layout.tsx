import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cloud Outage Profit Calculator",
  description: "Calculate SLA credits and business impact compensation during AWS, GCP, and Azure outages."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f8da34a2-8a6c-4f82-ada2-fd4a85098270"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
