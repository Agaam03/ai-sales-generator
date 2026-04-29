'use client';

import React, { useEffect, useRef, useState } from "react";
import { Menu, Heart, X, User } from "lucide-react";
import Link from "next/link";
import gsap from "gsap";

export const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    let isCurrentlyScrolled = false;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const shouldBeScrolled = scrollY > 50;
      const isMobile = window.innerWidth < 768;

      if (shouldBeScrolled !== isCurrentlyScrolled) {
        isCurrentlyScrolled = shouldBeScrolled;
        if (shouldBeScrolled) {
          gsap.to(nav, {
            width: isMobile ? "100%" : "65%",
            maxWidth: isMobile ? "100%" : "1200px",
            marginTop: isMobile ? "0px" : "20px",
            borderRadius: isMobile ? "0px" : "9999px",
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            backdropFilter: "blur(12px)",
            paddingTop: "0.75rem",
            paddingBottom: "0.75rem",
            paddingLeft: isMobile ? "1.5rem" : "2rem",
            paddingRight: isMobile ? "1.5rem" : "0.75rem",
            border: isMobile ? "none" : "1px solid rgba(0, 0, 0, 0.1)",
            boxShadow: "0 10px 40px -10px rgba(0, 0, 0, 0.15)",
            duration: 0.5,
            ease: "power3.out",
          });
        } else {
          gsap.to(nav, {
            width: "100%",
            maxWidth: "1440px", // from max-w-[1440px]
            marginTop: "0px",
            borderRadius: "0px",
            backgroundColor: "transparent",
            backdropFilter: "blur(0px)",
            paddingTop: "1.5rem", // py-6 -> 1.5rem
            paddingBottom: "1.5rem",
            paddingLeft: isMobile ? "1.5rem" : "1.5rem",
            paddingRight: isMobile ? "1.5rem" : "1.5rem",
            border: "1px solid transparent",
            boxShadow: "none",
            duration: 0.5,
            ease: "power3.out",
          });
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 w-full z-40 flex justify-center pointer-events-none">
        <nav
          ref={navRef}
          className="pointer-events-auto px-6 py-6 flex items-center justify-between w-full max-w-[1440px] transition-all"
        >
          <a href="#" className="flex items-center gap-2 shrink-0">
            <div className="w-6 h-6 bg-[var(--foreground)] rounded-sm relative overflow-hidden flex items-center justify-center">
              <span className="text-white text-xs font-bold leading-none">AI</span>
            </div>
            <span className="font-semibold text-lg tracking-tight font-display text-[var(--foreground)]">SalesGen</span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--text-secondary)] absolute left-1/2 -translate-x-1/2">
            {["Beranda", "Tentang", "Layanan", "Hasil"].map((item) => (
              <a
                href="#"
                key={item}
                className="hover:text-[var(--foreground)] transition-colors relative group cursor-pointer"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--sage-accent)] transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden md:block">
              <Link href="/login">
                <button className="bg-[var(--foreground)] text-[var(--background)] px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[var(--text-secondary)] transition-colors">
                  Login
                </button>
              </Link>
            </div>
            <button
              className="md:hidden p-2 text-[var(--foreground)]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </nav>
      </div>
 
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[var(--background)] p-6 pt-8 flex flex-col items-center">
          <div className="w-full flex justify-end mb-8">
            <button onClick={() => setMobileMenuOpen(false)}>
              <X size={28} className="text-[var(--foreground)]" />
            </button>
          </div>
          <div className="flex flex-col items-center gap-8 text-2xl font-display font-semibold text-[var(--foreground)]">
            <a href="#" onClick={() => setMobileMenuOpen(false)}>Beranda</a>
            <a href="#" onClick={() => setMobileMenuOpen(false)}>Tentang</a>
            <a href="#" onClick={() => setMobileMenuOpen(false)}>Layanan</a>
            <a href="#" onClick={() => setMobileMenuOpen(false)}>Hasil</a>
            <Link href="/login" className="w-full mt-8" onClick={() => setMobileMenuOpen(false)}>
              <button className="bg-[var(--foreground)] text-[var(--background)] px-8 py-3 rounded-full text-lg w-full">
                  Login
              </button>
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
