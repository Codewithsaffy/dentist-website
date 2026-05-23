"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/Motion";

const faqs = [
  {
    id: "01",
    question: "What services does Oralcare offer?",
    answer: "We offer a comprehensive range of dental services including general dentistry (exams, cleanings), cosmetic dentistry (whitening, veneers), orthodontics (braces, aligners), and oral surgery (implants, extractions).",
  },
  {
    id: "02",
    question: "How often should I visit the dentist?",
    answer: "For most people, we recommend visiting the dentist every six months for a routine check-up and professional cleaning. However, depending on your oral health needs, we may suggest more frequent visits.",
  },
  {
    id: "03",
    question: "Do dental treatments hurt?",
    answer: "Your comfort is our top priority. We use modern, gentle techniques and offer various sedation options to ensure your dental treatments are as pain-free and comfortable as possible.",
  },
  {
    id: "04",
    question: "How do I know which treatment is right for me?",
    answer: "During your initial consultation, our dentists will conduct a thorough examination and discuss your goals. We'll then provide personalized recommendations and walk you through all available treatment options.",
  },
  {
    id: "05",
    question: "Are cosmetic dental procedures safe?",
    answer: "Yes, when performed by qualified professionals, cosmetic procedures are highly safe. We use industry-approved materials and techniques to ensure your safety and deliver beautiful, lasting results.",
  },
  {
    id: "06",
    question: "Do you accept insurance or offer payment plans?",
    answer: "Yes, we accept most major dental insurance plans. We also offer flexible payment options and financing plans to ensure you can receive the dental care you need without stress.",
  },
];

export default function Faqs() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
    }
  };

  return (
    <section id="faqs" className="section-lg bg-secondary">
      <Reveal className="container-content">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          {/* Left Column: Heading — sticky while right side scrolls */}
          <div className="flex flex-col items-start lg:sticky lg:top-32 lg:self-start">
            <div className="mb-6 flex items-center gap-2 border-b border-border pb-4 max-w-[5rem]">
              <span className="h-1 w-1 rounded-full bg-foreground" />
              <span className="text-sm font-medium uppercase tracking-wider text-foreground">
                Faq
              </span>
            </div>
            
            <h2 className="mb-8 text-balance leading-tight">
              Frequently Asked Question
            </h2>
            
            <p className="max-w-md text-lead">
              From routine check-ups to advanced procedures, here&apos;s all the
              information you need before booking an appointment with us.
            </p>
          </div>

          {/* Right Column: Accordion */}
          <div className="flex flex-col gap-4">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;

              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-[2rem] bg-white shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="flex w-full items-center justify-between p-6 text-left focus:outline-none md:p-8"
                  >
                    <span className="text-xl font-medium text-foreground pr-8">
                      {faq.question}
                    </span>
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${
                        isOpen ? "bg-primary rotate-180" : "bg-primary"
                      }`}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-foreground"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 pt-0 md:px-8 md:pb-8 text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
