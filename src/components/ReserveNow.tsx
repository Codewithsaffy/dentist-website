"use client";

import { Reveal } from "@/components/Motion";

export default function ReserveNow() {
  return (
    <section id="appointment" className="section-lg bg-background py-20">
      <Reveal className="container-content">
        <div className="overflow-hidden rounded-[2.5rem] bg-[#0A1612] text-white">
          <div className="grid grid-cols-1 gap-12 p-8 md:p-12 lg:grid-cols-2 lg:gap-24 lg:p-16">
            
            {/* Left Column: Form */}
            <div className="rounded-[2rem] bg-white p-8 text-foreground shadow-lg md:p-10">
              <h3 className="mb-8 text-4xl font-medium tracking-tight">
                Schedule your<br />appointment now?
              </h3>
              
              <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium">Booking Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    placeholder="Jane Smith"
                    className="rounded-xl bg-secondary px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-sm font-medium">Phone *</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    placeholder="(123) 123-1331"
                    className="rounded-xl bg-secondary px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label htmlFor="services" className="text-sm font-medium">Services *</label>
                  <div className="relative">
                    <select 
                      id="services" 
                      className="w-full appearance-none rounded-xl bg-secondary px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50"
                      defaultValue=""
                    >
                      <option value="" disabled hidden>Select...</option>
                      <option value="general">General Dentistry</option>
                      <option value="cosmetic">Cosmetic Dentistry</option>
                      <option value="orthodontics">Orthodontics</option>
                      <option value="surgery">Oral Surgery</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="date" className="text-sm font-medium">Date</label>
                    <div className="relative">
                      <input 
                        type="date" 
                        id="date" 
                        className="w-full rounded-xl bg-secondary px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label htmlFor="time" className="text-sm font-medium">Time</label>
                    <div className="relative">
                      <input 
                        type="time" 
                        id="time" 
                        className="w-full rounded-xl bg-secondary px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                  </div>
                </div>
                
                <button type="submit" className="btn btn-primary mt-4 w-full justify-center py-4 text-base">
                  Submit
                </button>
              </form>
            </div>

            {/* Right Column: Text & Info */}
            <div className="flex flex-col justify-center py-4">
              <div className="mb-6 flex items-center gap-2 border-b border-white/20 pb-4 max-w-[8rem]">
                <span className="text-sm font-medium uppercase tracking-wider text-white">
                  Reserve Now
                </span>
              </div>
              
              <h2 className="mb-6 text-5xl font-medium tracking-tight text-white md:text-6xl">
                Get in Touch With Us
              </h2>
              
              <p className="mb-16 max-w-md text-lg leading-relaxed text-white/80">
                Have questions or need to schedule an appointment? Our friendly
                team is always here to help you. Reach out to us today and let&apos;s
                keep your smile healthy and bright.
              </p>
              
              <div className="grid grid-cols-1 gap-12 sm:grid-cols-2">
                {/* Feature 1 */}
                <div className="flex flex-col items-start">
                  <div className="mb-4 text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                      <path d="M16.5 7.5l4-4" />
                      <path d="M19.5 7.5h-3v3" />
                    </svg>
                  </div>
                  <h4 className="mb-3 text-2xl font-medium text-white">Quick response.</h4>
                  <p className="text-sm leading-relaxed text-white/70">
                    We&apos;ll quickly confirm your appointment once it&apos;s scheduled.
                  </p>
                </div>
                
                {/* Feature 2 */}
                <div className="flex flex-col items-start">
                  <div className="mb-4 text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 4v4" />
                      <path d="M10 6h4" />
                      <path d="M21 13c0-3.3-2.7-6-6-6s-6 2.7-6 6c0 1.3.4 2.5 1.1 3.5.7 1 1.9 1.5 1.9 2.5v1c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2v-1c0-1 1.2-1.5 1.9-2.5.7-1 1.1-2.2 1.1-3.5" />
                    </svg>
                  </div>
                  <h4 className="mb-3 text-2xl font-medium text-white">Dental Care Plan.</h4>
                  <p className="text-sm leading-relaxed text-white/70">
                    Once scheduled, we&apos;ll provide your appointment time and options.
                  </p>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </Reveal>
    </section>
  );
}
