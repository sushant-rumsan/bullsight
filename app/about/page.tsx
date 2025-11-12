import Link from "next/link";
import { Header } from "../components/header";

export const metadata = {
  title: "About - BullSight",
  description: "Learn about BullSight and important disclaimers",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="w-full max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Header Section */}
          <div>
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
              About BullSight
            </h1>
            <p className="text-lg text-foreground/70">
              BullSight is a lightweight, easy-to-use tool designed to help
              crypto traders identify bullish divergences quickly and
              accurately. It uses linear regression on price and RSI data to
              detect potential bullish signals over a configurable window of
              candles.
            </p>
          </div>

          {/* Main Description */}
          <div className="bg-surface border border-border rounded-lg p-6">
            <p className="text-foreground/70 leading-relaxed mb-4">
              The tool focuses on statistically significant divergences,
              reducing noise from trivial price swings, and provides clear
              signals that can be paired with other trading indicators and tools
              for better decision-making.
            </p>
          </div>

          {/* Key Features */}
          <div className="bg-surface border border-border rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Key Features</h2>
            <ul className="space-y-4 text-foreground/70">
              <li className="flex gap-3">
                <span className="text-primary font-bold">•</span>
                <span>
                  <strong className="text-foreground">
                    Uses linear regression
                  </strong>{" "}
                  to calculate slopes for price and RSI.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">•</span>
                <span>
                  <strong className="text-foreground">
                    Detects bullish divergences
                  </strong>{" "}
                  automatically.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">•</span>
                <span>
                  <strong className="text-foreground">
                    Works best when paired
                  </strong>{" "}
                  with other trading strategies and indicators.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">•</span>
                <span>
                  <strong className="text-foreground">
                    Free and lightweight
                  </strong>
                  , designed for easy integration with your workflow.
                </span>
              </li>
            </ul>
          </div>

          {/* Important Disclaimer */}
          <div className="bg-danger/10 border border-danger/30 rounded-lg p-6">
            <div className="flex gap-4">
              <div className="w-6 h-6 rounded-full bg-danger/20 flex items-center justify-center flex-shrink-0 mt-1">
                <div className="w-2 h-2 rounded-full bg-danger" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-danger mb-2">
                  Important Disclaimer
                </h2>
                <p className="text-sm text-foreground/80 leading-relaxed mb-3">
                  <strong>NOT Financial Advice:</strong> BullSight is a tool for
                  informational purposes only and should NOT be considered as
                  financial advice. This tool is provided for educational and
                  informational purposes only.
                </p>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  <strong>Tool Use Only:</strong> BullSight should only be
                  considered as a tool to assist with your own analysis. All
                  trading decisions are your own responsibility. Always conduct
                  your own research and consult with a qualified financial
                  advisor before making any investment decisions.
                </p>
              </div>
            </div>
          </div>

          {/* Contact & Support */}
          <div className="bg-surface border border-border rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Contact & Support</h2>
            <p className="text-foreground/70 mb-4">
              For support, questions, or feedback, you can reach out to me on
              Telegram:
            </p>
            <div className="flex items-center gap-2">
              <a
                href="https://t.me/sushant_tripathee"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-2 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
              >
                @sushant_tripathee
              </a>
            </div>
          </div>

          {/* Donation Link */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-3">Support BullSight</h2>
            <p className="text-foreground/70 mb-4">
              If you find BullSight helpful, consider supporting the project
              through donations. Your support helps us improve and maintain the
              service.
            </p>
            <Link
              href="/donate"
              className="inline-block px-6 py-2 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              View Donation Options
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
