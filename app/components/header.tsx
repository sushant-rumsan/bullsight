"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-surface/80 backdrop-blur-md sticky top-0 z-50">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 py-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-xs font-bold text-white">BS</span>
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-white">
              BullSight
            </span>
          </Link>

          <nav className="flex items-center gap-1">
            <Link
              href="/"
              className={`px-4 py-4 text-sm font-medium transition-colors relative ${
                pathname === "/"
                  ? "text-foreground"
                  : "text-foreground/60 hover:text-foreground"
              }`}
            >
              Home
              {pathname === "/" && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </Link>
            <Link
              href="/about"
              className={`px-4 py-4 text-sm font-medium transition-colors relative ${
                pathname === "/about"
                  ? "text-foreground"
                  : "text-foreground/60 hover:text-foreground"
              }`}
            >
              About
              {pathname === "/about" && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </Link>
            <Link
              href="/donate"
              className={`px-4 py-4 text-sm font-medium transition-colors relative ${
                pathname === "/donate"
                  ? "text-foreground"
                  : "text-foreground/60 hover:text-foreground"
              }`}
            >
              Donate
              {pathname === "/donate" && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
