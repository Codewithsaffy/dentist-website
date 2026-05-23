import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Motion";

const services = [
  {
    id: "01",
    title: "General Dentistry",
    description:
      "Routine exams, cleanings, and preventive care to keep your teeth and gums healthy.",
    features: [
      "Oral Surgery",
      "Digital Records",
      "Online Booking",
      "Multilingual Support",
    ],
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "02",
    title: "Orthodontics Care",
    description:
      "Personalized orthodontic solutions designed to align your teeth comfortably and effectively for a confident smile.",
    features: [
      "Clear Aligners",
      "Traditional Braces",
      "Retainer Programs",
      "3D Treatment Planning",
    ],
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "03",
    title: "Cosmetic Dentistry",
    description:
      "Enhance your natural beauty with advanced cosmetic treatments that create a brighter, more radiant smile.",
    features: [
      "Teeth Whitening",
      "Veneers & Bonding",
      "Smile Makeovers",
      "Digital Smile Preview",
    ],
    image:
      "https://images.unsplash.com/photo-1590650153855-d9e808231d41?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "04",
    title: "Oral Surgery",
    description:
      "Comprehensive surgical care performed with precision and comfort to restore and protect your oral health.",
    features: [
      "Wisdom Tooth Removal",
      "Dental Implants",
      "Bone Grafting",
      "Sedation Options",
    ],
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=800&auto=format&fit=crop",
  },
];

export default function Services() {
  return (
    <section id="services" className="section-lg bg-secondary">
      <Reveal className="container-content">
        {/* Header Row */}
        <div className="mb-20 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <h2 className="text-balance leading-tight text-foreground">
            Our Services
          </h2>
          <Link href="#all-services" className="btn btn-primary">
            View Services
          </Link>
        </div>

        {/* Services List */}
        <div className="flex flex-col gap-12">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col md:flex-row items-stretch gap-8 lg:gap-16"
            >
              {/* Image — stretches to match the content card height */}
              <div className="relative w-full md:w-[280px] lg:w-[320px] shrink-0 min-h-[240px] overflow-hidden rounded-[8px]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 320px"
                />
              </div>

              {/* Content Grid */}
              <div className="flex-1 w-full py-12 border-t border-b border-border">
                <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 lg:gap-12">
                  {/* Number & Features */}
                  <div className="flex flex-col gap-6">
                    <div className="font-heading text-4xl lg:text-5xl font-medium tracking-tight text-foreground">
                      {service.id}
                    </div>
                    <ul className="flex flex-col gap-4 mt-2">
                      {service.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-3 text-muted-foreground text-[15px]"
                        >
                          <span className="h-[4px] w-[4px] shrink-0 rounded-sm bg-muted-foreground/80" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Title & Description */}
                  <div className="flex flex-col items-start gap-4">
                    <h3 className="font-heading text-4xl lg:text-[2.75rem] leading-tight font-medium tracking-tight text-foreground">{service.title}</h3>
                    <p className="text-muted-foreground text-base leading-relaxed max-w-md">{service.description}</p>
                    <Link href={`#service-${service.id}`} className="btn btn-primary mt-6">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
