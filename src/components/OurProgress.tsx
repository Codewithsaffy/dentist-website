"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/Motion";

const processes = [
  {
    id: "01",
    title: "Schedule Your Appointment",
    description:
      "Booking your visit is simple. Choose a time that works best for you through our online portal or by giving us a call.",
    features: ["Easy booking", "Flexible hours", "Instant confirmation"],
    image:
      "https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "02",
    title: "Consultation & Assessment",
    description:
      "Your journey to a healthier smile starts with a detailed consultation. Our dentists take the time to understand your needs, discuss your goals, and perform a thorough oral examination to identify the best approach for your care.",
    features: ["Full check-up", "Honest advice", "Modern tools", "Custom insights"],
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "03",
    title: "Personalized Treatment Plan",
    description:
      "We design a tailored plan that addresses your specific dental needs, ensuring clear communication about procedures and costs.",
    features: ["Custom planning", "Transparent pricing", "Step-by-step guide"],
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "04",
    title: "Treatment & Follow-Up",
    description:
      "Experience gentle, expert care followed by comprehensive aftercare support to maintain your perfect smile.",
    features: ["Gentle care", "Post-treatment support", "Maintenance tips"],
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop",
  },
];

export default function OurProgress() {
  const [activeId, setActiveId] = useState<string>("02");

  return (
    <section id="process" className="section-lg bg-background">
      <Reveal className="container-content">
        {/* Top Header Row */}
        <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="flex flex-col">
            <div className="mb-6 flex items-center gap-2 border-b border-border pb-4 max-w-[12rem]">
              <span className="h-1 w-1 rounded-full bg-foreground" />
              <span className="text-sm font-medium uppercase tracking-wider text-foreground">
                Our Process
              </span>
            </div>
            <h2 className="text-balance leading-tight">Working Process</h2>
          </div>
          <div className="flex items-end">
            <p className="text-lead max-w-lg text-balance">
              From your first visit to your final check-up, we simplify dental
              care. Our team ensures you achieve the smile you deserve—hassle-free.
            </p>
          </div>
        </div>

        {/* Accordion List */}
        <div className="flex flex-col gap-4">
          {processes.map((process) => {
            const isActive = activeId === process.id;

            return (
              <div
                key={process.id}
                className={`overflow-hidden rounded-[2.5rem] transition-colors duration-500 ${
                  isActive
                    ? "bg-foreground text-white"
                    : "border border-border bg-white text-foreground"
                }`}
              >
                {/* Header Area (Always visible) */}
                <button
                  onClick={() => setActiveId(isActive ? "" : process.id)}
                  className="flex w-full items-center justify-between p-6 md:p-8 lg:p-10"
                >
                  <div className="flex items-center gap-6 md:gap-10">
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-full border text-lg font-medium transition-colors duration-500 ${
                        isActive
                          ? "border-white/20 bg-transparent text-white"
                          : "border-border bg-transparent text-foreground"
                      }`}
                    >
                      {process.id}
                    </div>
                    <h3
                      className={`text-2xl font-medium tracking-tight md:text-4xl transition-colors duration-500 ${
                        isActive ? "text-white" : "text-foreground"
                      }`}
                    >
                      {process.title}
                    </h3>
                  </div>
                  <div
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ${
                      isActive
                        ? "bg-white text-foreground hover:bg-white/90"
                        : "bg-primary text-primary-foreground hover:bg-primary/90"
                    }`}
                  >
                    {isActive ? (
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
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    ) : (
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
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    )}
                  </div>
                </button>

                {/* Expanded Content Area */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="grid grid-cols-1 gap-12 p-6 pt-0 md:p-8 md:pt-0 lg:grid-cols-2 lg:p-10 lg:pt-0">
                        {/* Image */}
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl lg:aspect-auto">
                          <Image
                            src={process.image}
                            alt={process.title}
                            fill
                            className="object-cover object-center"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                          />
                        </div>

                        {/* Text Content */}
                        <div className="flex flex-col items-start justify-center">
                          <p className="mb-10 text-lg leading-relaxed text-white/90 md:text-xl">
                            {process.description}
                          </p>
                          <div className="mb-10 flex flex-col gap-4">
                            <span className="text-sm font-medium text-white/70">
                              Features
                            </span>
                            <div className="flex flex-wrap gap-3">
                              {process.features.map((feature, i) => (
                                <span
                                  key={i}
                                  className="rounded-full bg-white px-4 py-2 text-sm font-medium text-foreground"
                                >
                                  {feature}
                                </span>
                              ))}
                            </div>
                          </div>
                          <Link href="#appointment" className="btn btn-primary">
                            Make an Appointment
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
