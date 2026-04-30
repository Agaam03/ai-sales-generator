'use client';

import React, { useEffect, useRef, useState } from "react";
import { Menu, Heart, X, User as UserIcon, LayoutDashboard, LogOut } from "lucide-react";
import Link from "next/link";
import gsap from "gsap";
import { useAuth } from "@/context/AuthContext";

export const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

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
            maxWidth: "1440px",
            marginTop: "0px",
            borderRadius: "0px",
            backgroundColor: "transparent",
            backdropFilter: "blur(0px)",
            paddingTop: "1.5rem",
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

    const ctx = gsap.context(() => {
      window.addEventListener("scroll", handleScroll);
    });

    return () => {
      ctx.revert();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 w-full z-40 flex justify-center pointer-events-none">
        <nav
          ref={navRef}
          className="pointer-events-auto px-4 sm:px-6 py-6 flex items-center justify-between w-full max-w-[1440px] transition-all"
        >
          <a href="#" className="flex items-center gap-2 shrink-0">
            <div className="w-6 h-6 bg-(--foreground) rounded-sm relative overflow-hidden flex items-center justify-center">
              <span className="text-white text-xs font-bold leading-none">AI</span>
            </div>
            <span className="font-semibold text-lg tracking-tight font-display text-(--foreground)">SalesGen</span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-(--text-secondary) absolute left-1/2 -translate-x-1/2">
            {["Beranda", "Tentang", "Layanan", "Hasil"].map((item) => (
              <a
                href="#"
                key={item}
                className="hover:text-(--foreground) transition-colors relative group cursor-pointer"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-(--sage-accent) transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden md:block">
              {user ? (
                <div className="relative">
                  <button 
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 p-1 pr-3 rounded-full hover:bg-gray-100 transition-colors border border-gray-200"
                  >
                    {user.photoURL ? (
                      <img 
                        src={user.photoURL} 
                        alt={user.displayName || "User"} 
                        className="w-8 h-8 rounded-full border border-gray-200"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-(--sage-accent)/20 flex items-center justify-center text-(--sage-accent)">
                        <UserIcon size={18} />
                      </div>
                    )}
                    <span className="text-sm font-medium text-(--foreground)">
                      {user.displayName?.split(' ')[0] || "User"}
                    </span>
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                      <Link 
                        href="/dashboard"
                        className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <LayoutDashboard size={16} />
                        Dashboard
                      </Link>
                      <button 
                        onClick={() => {
                          logout();
                          setShowUserMenu(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <LogOut size={16} />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link href="/login">
                  <button className="bg-(--foreground) text-(--background) px-5 py-2.5 rounded-full text-sm font-medium hover:bg-(--text-secondary) transition-colors">
                    Login
                  </button>
                </Link>
              )}
            </div>
            <button
              className="md:hidden p-2 text-(--foreground)"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </nav>
      </div>
 
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-(--background) p-6 pt-8 flex flex-col items-center">
          <div className="w-full flex justify-end mb-8">
            <button onClick={() => setMobileMenuOpen(false)}>
              <X size={28} className="text-(--foreground)" />
            </button>
          </div>
          <div className="flex flex-col items-center gap-8 text-2xl font-display font-semibold text-(--foreground) w-full">
            <a href="#" onClick={() => setMobileMenuOpen(false)}>Beranda</a>
            <a href="#" onClick={() => setMobileMenuOpen(false)}>Tentang</a>
            <a href="#" onClick={() => setMobileMenuOpen(false)}>Layanan</a>
            <a href="#" onClick={() => setMobileMenuOpen(false)}>Hasil</a>
            
            <div className="w-full h-px bg-gray-100 my-4"></div>
            
            {user ? (
              <div className="flex flex-col items-center gap-6 w-full">
                <div className="flex items-center gap-3">
                   {user.photoURL ? (
                      <img 
                        src={user.photoURL} 
                        alt={user.displayName || "User"} 
                        className="w-12 h-12 rounded-full border-2 border-(--sage-accent)"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-(--sage-accent)/20 flex items-center justify-center text-(--sage-accent)">
                        <UserIcon size={24} />
                      </div>
                    )}
                    <div className="text-center">
                      <p className="text-lg font-bold">{user.displayName || "User"}</p>
                      <p className="text-sm text-gray-500 font-normal">{user.email}</p>
                    </div>
                </div>
                <Link href="/dashboard" className="w-full" onClick={() => setMobileMenuOpen(false)}>
                  <button className="bg-(--foreground) text-(--background) px-8 py-3 rounded-full text-lg w-full flex items-center justify-center gap-2">
                    <LayoutDashboard size={20} />
                    Dashboard
                  </button>
                </Link>
                <button 
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-red-500 text-lg font-medium flex items-center gap-2"
                >
                  <LogOut size={20} />
                  Logout
                </button>
              </div>
            ) : (
              <Link href="/login" className="w-full" onClick={() => setMobileMenuOpen(false)}>
                <button className="bg-(--foreground) text-(--background) px-8 py-3 rounded-full text-lg w-full">
                    Login
                </button>
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  );
};
