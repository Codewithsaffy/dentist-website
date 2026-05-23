"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const heroTransition = { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const };

export default function Hero() {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-accent pt-24">
      {/* Background Image */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src="/hero-bg.png"
          alt="Smiling woman with radiant teeth"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Subtle gradient overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
      </motion.div>

      <div className="container-content relative z-10 grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col items-start justify-center text-white">
          <motion.h1
            className="mb-6 text-white text-[4rem] leading-[1.1] md:text-[5rem] lg:text-[6.5rem]"
            initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={heroTransition}
          >
            Awesome <br />
            Dental Care
          </motion.h1>
          <motion.p
            className="mb-10 max-w-lg text-lg leading-relaxed text-white/90"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...heroTransition, delay: 0.12 }}
          >
            Prepare to enhance your smile with dental treatments that boost
            your confidence and brighten your day!
          </motion.p>

          <motion.div
            className="mb-20 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...heroTransition, delay: 0.22 }}
          >
            <Link href="#appointment" className="btn btn-primary">
              Book Appointment
            </Link>
            <Link
              href="#services"
              className="btn bg-white text-foreground hover:bg-secondary"
            >
              Our Services
            </Link>
          </motion.div>

          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...heroTransition, delay: 0.32 }}
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-foreground">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M12 8v8" />
                <path d="M8 12h8" />
              </svg>
            </div>
            <div>
              <h4 className="text-xl font-bold text-white">
                Top Dentists & Tech
              </h4>
              <p className="text-white/80">
                Our team uses advanced tools for precise care.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
