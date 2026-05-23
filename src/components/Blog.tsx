import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Motion";

const blogPosts = [
  {
    date: "Nov 1, 2025",
    title: "Celebrating over 15 years of crafting healthy, confident smiles.",
    description: "Delivering beautiful smiles with expert care, advanced technology, and compassionate service.",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop",
  },
  {
    date: "Nov 1, 2025",
    title: "Nourishing Foods for Strong, Healthy Teeth and Lasting Oral Wellness.",
    description: "From crunchy apples to leafy greens, discover the best foods for stronger teeth and gums.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop",
  },
  {
    date: "Nov 1, 2025",
    title: "Dental Implants vs. Dentures. Which Is Right for You?",
    description: "A complete guide to understanding the differences, benefits, and costs of implants and dentures.",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="section-lg bg-secondary">
      <Reveal className="container-content">
        {/* Header Row */}
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col">
            <div className="mb-6 flex items-center gap-2 border-b border-border pb-4 max-w-[8rem]">
              <span className="h-1 w-1 rounded-full bg-foreground" />
              <span className="text-sm font-medium uppercase tracking-wider text-foreground">
                Blog
              </span>
            </div>
            <h2 className="text-balance leading-tight">Our Blog</h2>
          </div>
          <Link href="#all-articles" className="btn btn-primary">
            Read All Articles
          </Link>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <div key={index} className="flex flex-col group cursor-pointer">
              <div className="mb-4 text-sm font-medium text-muted-foreground">
                {post.date}
              </div>
              <h3 className="mb-6 text-xl font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
                {post.title}
              </h3>
              
              <div className="relative mb-6 aspect-[3/2] w-full overflow-hidden rounded-3xl">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                {post.description}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
