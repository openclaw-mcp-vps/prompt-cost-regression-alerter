import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Prompt Cost Regression Alerter — Alert When Prompt Costs Spike",
  description: "Monitor AI prompt costs in real-time. Get instant alerts via email or Slack when usage patterns indicate cost regressions or budget overruns."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a7eb406d-c90e-405f-b408-04c991f5a992"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
