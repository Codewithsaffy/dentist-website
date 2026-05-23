import Image from "next/image";
import { Reveal } from "@/components/Motion";

const testimonials = [
  {
    title: "How Urgent Treatment Restored My Confidence",
    content: `"I had a sudden dental issue that left me worried about my appearance. The team acted quickly and professionally, and now I feel confident smiling again!"`,
    author: "Emily Johnson",
    location: "New York, USA",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
  },
  {
    title: "Friendly & Comfortable Dental Experience",
    content: `"I was always nervous about visiting the dentist, but this clinic changed my perspective. The staff was so friendly, and my smile has never looked better!"`,
    author: "Liam Patel",
    location: "London, UK",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
  },
  {
    title: "Emergency Care That Saved My Smile",
    content: `"When I chipped my tooth in an accident, they treated me immediately. Thanks to their expertise, my smile looks flawless, and I felt completely cared for."`,
    author: "Sofia Martínez",
    location: "Madrid, Spain",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
  },
  {
    title: "Personalized Treatment That Truly Works",
    content: `"The dentist created a carefully personalized plan for me, and every step was easy to follow. My teeth have never felt healthier, stronger, or looked better!"`,
    author: "Ahmed K",
    location: "Dubai, UAE",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-lg bg-secondary">
      <Reveal className="container-content">
        {/* Header Row */}
        <div className="mb-16 grid grid-cols-1 items-end gap-8 lg:grid-cols-2">
          <div className="flex flex-col">
            <div className="mb-6 flex items-center gap-2 border-b border-border pb-4 max-w-[10rem]">
              <span className="h-1 w-1 rounded-full bg-foreground" />
              <span className="text-sm font-medium uppercase tracking-wider text-foreground">
                Testimonials
              </span>
            </div>
            <h2 className="text-balance leading-tight">
              Smiles That Speak for Themselves
            </h2>
          </div>
          <p className="text-lead text-balance max-w-lg lg:ml-auto">
            Stay in comfort anywhere in the world. From luxury resorts to cozy
            homestays, we offer accommodations to suit every style and budget.
            {/* Note: I'm leaving the template's placeholder text as it appeared in the screenshot, but typically this would be dental-related. */}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="flex h-full flex-col justify-between rounded-3xl bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex flex-col">
                <h3 className="mb-6 text-xl font-medium leading-tight text-foreground">
                  {testimonial.title}
                </h3>
                <p className="mb-8 leading-relaxed text-muted-foreground">
                  {testimonial.content}
                </p>
              </div>

              <div className="mt-auto flex flex-col pt-6 border-t border-border/50">
                <div className="mb-4 relative h-14 w-14 overflow-hidden rounded-2xl">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.author}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div className="font-bold text-foreground">
                  {testimonial.author}
                </div>
                <div className="text-sm text-muted-foreground">
                  {testimonial.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
