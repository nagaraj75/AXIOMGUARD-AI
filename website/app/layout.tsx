import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AXIOMGUARD AI — Runtime Authority & Permission Intelligence",
    template: "%s · AXIOMGUARD AI",
  },
  description:
    "Intelligence to Act. Authority to Control. Runtime authority & permission control for autonomous AI agents — bounded, time-limited, policy-versioned and enforceable at runtime.",
  applicationName: "AXIOMGUARD AI",
  keywords: [
    "AI agents",
    "runtime authority",
    "permission intelligence",
    "policy engine",
    "agent governance",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    title: "AXIOMGUARD AI — Runtime Authority & Permission Intelligence",
    description:
      "Intelligence to Act. Authority to Control. Bounded, time-limited, policy-versioned authority for autonomous AI agents.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#070b16",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-navy-950 text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}
