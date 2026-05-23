"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Motion";

export default function WhyUs() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDrag = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    let clientX = 0;
    
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = (e as React.MouseEvent).clientX;
    }
    
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  };

  return (
    <section id="why-us" className="section-lg bg-secondary">
      <Reveal className="container-content">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          {/* Left Column */}
          <div className="flex flex-col items-start gap-8">
            <div className="flex flex-col">
              <div className="mb-6 flex items-center gap-2 border-b border-border pb-4 max-w-[8rem]">
                <span className="h-1 w-1 rounded-full bg-foreground" />
                <span className="text-sm font-medium uppercase tracking-wider text-foreground">
                  Why us?
                </span>
              </div>
              <h2 className="text-balance leading-tight">
                Before & After Gallery
              </h2>
            </div>
            
            <p className="text-lead text-balance max-w-lg">
              Check out our Before & After Gallery, highlighting amazing smile
              transformations that boost confidence and dental care.
            </p>

            <div className="flex flex-col gap-6 w-full max-w-lg mt-4">
              {/* Feature 1 */}
              <div className="flex items-start gap-6">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-border bg-white text-foreground shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                    <path d="M12 5 9.04 9.53a11.11 11.11 0 0 0-2.51 3.22l-.4.8a1.65 1.65 0 0 0 .54 2.14 1.71 1.71 0 0 0 2.25-.33l.4-.41a2 2 0 0 1 3.12.33l.1.13a2 2 0 0 0 3.1 0l.1-.13a2 2 0 0 1 3.12-.33l.4.41a1.71 1.71 0 0 0 2.25.33 1.65 1.65 0 0 0 .54-2.14l-.4-.8a11.11 11.11 0 0 0-2.51-3.22L12 5Z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-medium mb-2">Free Consultation</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    At OralCare, we&apos;ve got your back! Our awesome team uses the
                    latest techniques to get to know what you want and need.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start gap-6">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-border bg-white text-foreground shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                    <line x1="9" y1="9" x2="9.01" y2="9"/>
                    <line x1="15" y1="9" x2="15.01" y2="9"/>
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-medium mb-2">Smiles Made Simple!</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Anxious about your dentist visit? Relax! Our friendly dentists make
                    every appointment stress-free.
                  </p>
                </div>
              </div>
            </div>

            <Link href="#appointment" className="btn btn-primary mt-6">
              Make an Appointment
            </Link>
          </div>

          {/* Right Column: Image Comparison */}
          <div 
            ref={containerRef}
            className="relative w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] overflow-hidden rounded-[8px] select-none touch-none cursor-ew-resize group"
            onMouseMove={(e) => e.buttons === 1 && handleDrag(e)}
            onMouseDown={handleDrag}
            onTouchMove={handleDrag}
            onTouchStart={handleDrag}
          >
            {/* Base Image (After - White Teeth) */}
            <div className="absolute inset-0 z-0">
              <Image
                src="/why-us/smile-after.png"
                alt="After teeth whitening"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
                draggable={false}
              />
            </div>
            
            {/* Overlay Image (Before - Yellow Teeth) */}
            <div
              className="absolute inset-0 z-10"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <Image
                src="/why-us/smile-before.png"
                alt="Before teeth whitening"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
                draggable={false}
              />
            </div>
            
            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 z-20 w-1 bg-white cursor-ew-resize transform -translate-x-1/2"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-foreground shadow-[0_0_15px_rgba(0,0,0,0.15)] transition-transform group-hover:scale-110">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                  <polyline points="21 18 15 12 21 6" transform="rotate(180 15 12)" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
