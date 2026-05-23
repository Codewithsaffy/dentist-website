"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Header() {
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollingUp = currentScrollY < lastScrollY.current;

      if (currentScrollY <= 24 || scrollingUp) {
        setIsVisible(true);
      } else if (currentScrollY > 120) {
        setIsVisible(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -120 }}
      animate={{ opacity: 1, y: isVisible ? 0 : -120 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-6 left-0 right-0 z-50 px-4 md:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex h-20 items-center justify-between rounded-[8px] bg-white px-6 shadow-sm ring-1 ring-black/5">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 flex-wrap items-center justify-center">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-foreground"
              >
                <path
                  d="M16 2C8.26801 2 2 8.26801 2 16C2 23.732 8.26801 30 16 30C23.732 30 30 23.732 30 16C30 8.26801 23.732 2 16 2ZM16 26C10.4772 26 6 21.5228 6 16C6 10.4772 10.4772 6 16 6C21.5228 6 26 10.4772 26 16C26 21.5228 21.5228 26 16 26Z"
                  fill="currentColor"
                  fillRule="evenodd"
                  clipRule="evenodd"
                />
                <path
                  d="M16 2V16H2C2 8.26801 8.26801 2 16 2Z"
                  fill="currentColor"
                />
                <path
                  d="M30 16H16V30C23.732 30 30 23.732 30 16Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <span className="font-heading text-2xl font-bold tracking-tight text-foreground">
              OralCare
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            <Link
              href="/"
              className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-foreground transition-colors"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
              Home
            </Link>
            <Link
              href="#about"
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
              About
            </Link>
            <Link
              href="#services"
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
              Services
            </Link>
            <Link
              href="#team"
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
              Team
            </Link>
            <Link
              href="#blog"
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
              Blog
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="flex items-center">
            <Link href="#appointment" className="btn btn-primary">
              Book Appointment
            </Link>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
