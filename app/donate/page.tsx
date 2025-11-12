"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "../components/header";
import { Copy, Check } from "lucide-react";

interface DonationOption {
  name: string;
  symbol: string;
  address: string;
  color: string;
  bgColor: string;
}

const donationAddresses: DonationOption[] = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    address: "3Dhcs6e4KeiayA4VTXxDMP5RHy4AAwvy5m",
    color: "#f7931a",
    bgColor: "bg-orange-500/10",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    address: "0xb82a08458b7b3066c715e7dcd3e469440d85450a",
    color: "#627eea",
    bgColor: "bg-blue-500/10",
  },
  {
    name: "Base",
    symbol: "BASE",
    address: "0xb82a08458b7b3066c715e7dcd3e469440d85450a",
    color: "#0052ff",
    bgColor: "bg-blue-600/10",
  },
  {
    name: "KCC",
    symbol: "KCC",
    address: "0xb82a08458b7b3066c715e7dcd3e469440d85450a",
    color: "#14c8ff",
    bgColor: "bg-cyan-500/10",
  },
  {
    name: "BEP20",
    symbol: "BSC",
    address: "0xb82a08458b7b3066c715e7dcd3e469440d85450a",
    color: "#f3ba2f",
    bgColor: "bg-yellow-500/10",
  },
  {
    name: "Arbitrum",
    symbol: "ARB",
    address: "0xb82a08458b7b3066c715e7dcd3e469440d85450a",
    color: "#28a0f0",
    bgColor: "bg-blue-500/10",
  },
  {
    name: "Optimism",
    symbol: "OP",
    address: "0xb82a08458b7b3066c715e7dcd3e469440d85450a",
    color: "#ff0420",
    bgColor: "bg-red-500/10",
  },
  {
    name: "Solana",
    symbol: "SOL",
    address: "5o7CSqfJkm9EAY6PsESjFnns6d2Vip13U6TMCUUjQCQg",
    color: "#14f195",
    bgColor: "bg-green-500/10",
  },
  {
    name: "Monero",
    symbol: "XMR",
    address:
      "83C6rVsRbZCWMqRaey9k2cPKZxB71nMJdSCUC5HVsd3SAWe1r85qPXQW856Jk77SP9WwBa3EAbV9cAs2AMideeKJHVQYbuu",
    color: "#ff6600",
    bgColor: "bg-orange-600/10",
  },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="p-2 rounded-lg hover:bg-surface-secondary transition-colors"
      title={copied ? "Copied!" : "Copy to clipboard"}
    >
      {copied ? (
        <Check className="w-5 h-5 text-success" />
      ) : (
        <Copy className="w-5 h-5 text-foreground/60 hover:text-foreground" />
      )}
    </button>
  );
}

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="w-full max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Header Section */}
          <div>
            <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
              Support BullSight
            </h1>
            <p className="text-lg text-foreground/70">
              BullSight is provided completely free, with the goal of helping
              traders spot bullish divergences quickly and efficiently. Your
              donations will help me:
            </p>
          </div>

          {/* Info Banner */}
          <div className="bg-surface border border-border rounded-lg p-6">
            <ul className="space-y-3 text-foreground/70">
              <li className="flex gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Continue improving the tool.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Keep it free for everyone.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">•</span>
                <span>Add new features and enhancements.</span>
              </li>
            </ul>
            <p className="mt-4 text-foreground/70">
              Even a small contribution makes a difference and is greatly
              appreciated! Thank you for supporting the development of
              BullSight.
            </p>
          </div>

          {/* Donation Options */}
          <div>
            <h2 className="text-2xl font-bold mb-6">
              Cryptocurrency Addresses
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {donationAddresses.map((option) => (
                <div
                  key={option.symbol}
                  className={`${option.bgColor} border border-border rounded-lg p-6 hover:border-primary/40 transition-colors`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{option.name}</h3>
                      <p className="text-sm text-foreground/60">
                        {option.symbol}
                      </p>
                    </div>
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-sm"
                      style={{
                        backgroundColor: `${option.color}20`,
                        color: option.color,
                      }}
                    >
                      {option.symbol}
                    </div>
                  </div>

                  <div className="bg-surface border border-border/50 rounded-lg p-3 mb-4">
                    <p className="text-xs text-foreground/60 mb-2 font-mono break-all">
                      {option.address}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <CopyButton text={option.address} />
                    <span className="text-xs text-foreground/60 py-2">
                      Click icon to copy address
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Thank You */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
            <p className="text-foreground/70">
              We're grateful for your support and trust in BullSight. Every
              contribution makes a difference.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <Link
              href="/about"
              className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
            >
              ← Back to About
            </Link>
            <Link
              href="/"
              className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors"
            >
              Back to Scanner →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
