import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Motion";

const teamMembers = [
  {
    name: "Dr. Julien Lefèvre",
    role: "Cosmetic Dentistry",
    phone: "(408) 555-0382",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Dr. Amelia Grant",
    role: "Orthodontics Specialist",
    phone: "(408) 555-0383",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Dr. Victor Han",
    role: "Oral Surgeon",
    phone: "(408) 555-0384",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop",
  },
];

export default function Team() {
  return (
    <section id="team" className="section-lg bg-background">
      <Reveal className="container-content">
        {/* Header Row */}
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col">
            <div className="mb-6 flex items-center gap-2 border-b border-border pb-4 max-w-[8rem]">
              <span className="h-1 w-1 rounded-full bg-foreground" />
              <span className="text-sm font-medium uppercase tracking-wider text-foreground">
                Team
              </span>
            </div>
            <h2 className="text-balance leading-tight">Team Members</h2>
          </div>
          <Link href="#all-team" className="btn btn-primary">
            View All
          </Link>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="flex flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition-all hover:shadow-md"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-accent/20">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              {/* Content Area */}
              <div className="flex flex-col p-8 pt-6">
                <h3 className="mb-2 text-2xl font-medium tracking-tight text-foreground">
                  {member.name}
                </h3>
                <p className="mb-6 text-sm text-muted-foreground">{member.role}</p>

                <div className="mb-8 flex items-center justify-between">
                  {/* Phone */}
                  <a
                    href={`tel:${member.phone.replace(/[^0-9]/g, "")}`}
                    className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                    {member.phone}
                  </a>

                  {/* Social Icons */}
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <a href="#" className="transition-colors hover:text-foreground">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                        <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                      </svg>
                    </a>
                    <a href="#" className="transition-colors hover:text-foreground">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                        <rect x="2" y="9" width="4" height="12"/>
                        <circle cx="4" cy="4" r="2"/>
                      </svg>
                    </a>
                    <a href="#" className="transition-colors hover:text-foreground">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                      </svg>
                    </a>
                  </div>
                </div>

                <Link href="#appointment" className="btn btn-primary w-full justify-center">
                  Book an Appointment
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
