import Link from "next/link";
import { Reveal } from "@/components/Motion";

export default function Footer() {
  return (
    <footer className="bg-[#0A1612] pt-24 pb-12 text-white">
      <Reveal className="mx-auto max-w-7xl px-4 md:px-8">
        
        {/* Top Section */}
        <div className="mb-20 grid grid-cols-1 gap-12 md:grid-cols-2">
          <div className="flex flex-col">
            <h2 className="mb-6 text-4xl font-medium tracking-tight text-white">
              Let&apos;s Connect
            </h2>
            <p className="mb-2 text-lg">(480) 555-0103</p>
            <p className="text-white/70">Mon - Fri, 5am - 6pm PST</p>
          </div>
          
          <div className="flex flex-col md:items-end">
            <p className="mb-4 text-white/70">Reach out to us at:</p>
            <a 
              href="mailto:hello@oralcare.com" 
              className="text-3xl font-medium tracking-tight hover:text-primary transition-colors sm:text-4xl"
            >
              hello@oralcare.com
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="mb-16 h-px w-full bg-white/10" />

        {/* Middle Section: Links */}
        <div className="mb-24 grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="flex flex-col gap-4 text-sm">
            <h4 className="mb-4 text-white/50">Menu</h4>
            <Link href="/" className="text-primary hover:text-primary transition-colors">Home</Link>
            <Link href="#about" className="hover:text-primary transition-colors">About</Link>
            <Link href="#services" className="hover:text-primary transition-colors">Services</Link>
            <Link href="#team" className="hover:text-primary transition-colors">Team</Link>
            <Link href="#blog" className="hover:text-primary transition-colors">Blog</Link>
            <Link href="#appointment" className="hover:text-primary transition-colors">Book Appointment</Link>
          </div>

          <div className="flex flex-col gap-4 text-sm">
            <h4 className="mb-4 text-white/50">Legal Page</h4>
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms and Conditions</Link>
          </div>

          <div className="flex flex-col gap-4 text-sm">
            <h4 className="mb-4 text-white/50">Utility Page</h4>
            <Link href="/404" className="hover:text-primary transition-colors">404</Link>
          </div>

          <div className="flex flex-col gap-4 text-sm md:items-end">
            <div className="flex flex-col gap-4">
              <h4 className="mb-4 text-white/50">Socials</h4>
              <a href="#" className="hover:text-primary transition-colors">Instagram</a>
              <a href="#" className="hover:text-primary transition-colors">Linkedin</a>
              <a href="#" className="hover:text-primary transition-colors">Twitter</a>
              <a href="#" className="hover:text-primary transition-colors">Facebook</a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col-reverse items-center justify-between gap-8 md:flex-row md:items-end">
          <p className="text-sm text-white/70">
            © Copyright 2025. All Rights Reserved by Nivrit
          </p>
          <div className="text-[clamp(4rem,15vw,12rem)] font-medium leading-none tracking-tighter">
            OralCare
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
