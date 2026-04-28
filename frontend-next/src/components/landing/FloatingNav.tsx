import Link from "next/link";
import { ChevronDown } from "lucide-react";

export function FloatingNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full">
      <div className="flex items-center justify-between bg-white/80 backdrop-blur-md px-8 md:px-[120px] py-4 border-b border-[#C0E1D2]/50 max-w-9xl mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span
            className="text-[24px] font-semibold text-[#0e1311]"
            style={{
              fontFamily: "var(--font-schibsted), sans-serif",
              letterSpacing: "-1.44px",
            }}
          >
            Logoipsum
          </span>
        </Link>

        {/* Menu Items */}
        <div className="hidden lg:flex items-center gap-7">
          {["Platform", "Features", "Projects", "Community", "Contact"].map(
            (item) => (
              <Link
                key={item}
                href={
                  item === "Platform"
                    ? "/"
                    : `#${item.toLowerCase().replace(/\s+/g, "-")}`
                }
                className="flex items-center gap-1 text-[16px] font-medium text-[#0e1311]/70 hover:text-[#0e1311] transition-colors"
                style={{
                  fontFamily: "var(--font-schibsted), sans-serif",
                  letterSpacing: "-0.2px",
                }}
              >
                {item}
                {item === "Features" && (
                  <ChevronDown className="h-4 w-4" />
                )}
              </Link>
            )
          )}
        </div>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3  max-w-xl">
          <Link
            href="/login"
            className="text-[12px] font-medium text-[#0e1311] hover:text-[#7DA78C] transition-colors px-2 py-1.5"
            style={{ width: "82px", textAlign: "center" }}
          >
            Sign Up
          </Link>
          <Link
            href="/login"
            className="bg-[#0e1311] text-white text-[12px] font-medium px-2 py-1.5 rounded-lg hover:bg-[#0e1311]/90 transition-colors"
            style={{ width: "101px", textAlign: "center" }}
          >
            Log In
          </Link>
        </div>
      </div>
    </nav>
  );
}
