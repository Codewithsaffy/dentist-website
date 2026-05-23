"use client";

import { Reveal } from "@/components/Motion";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

type GalleryImage = {
  alt: string;
  offset: number;
  src: string;
};

const topImages: GalleryImage[] = [
  {
    src: "https://framerusercontent.com/images/b9TsmzwkxREQyTNDwFnXGs62gcE.png?scale-down-to=512&width=4000&height=3720",
    alt: "Woman holding flowers near her face",
    offset: 0,
  },
  {
    src: "https://framerusercontent.com/images/l4q259ohAEdLXMS86lpXdkAayA.png?scale-down-to=512&width=4000&height=3720",
    alt: "Close-up of a bright smile",
    offset: 42,
  },
  {
    src: "https://framerusercontent.com/images/DZDtEqZMECTGa11smcMLBJgYlE4.jpg?scale-down-to=512&width=3410&height=2273",
    alt: "Woman smiling warmly",
    offset: 90,
  },
  {
    src: "https://framerusercontent.com/images/jSTbsq6gaZhvqan6R5O9OhgpulE.png?scale-down-to=512&width=4000&height=3720",
    alt: "Person smiling in a bucket hat",
    offset: 130,
  },
  {
    src: "https://framerusercontent.com/images/pHIW0ypCtCK4kyeThfb7FwA1w.jpg?width=900&height=975",
    alt: "Smiling child",
    offset: 174,
  },
  {
    src: "https://framerusercontent.com/images/2q35jra7udaOdBlB327qvAp8eAA.png?scale-down-to=512&width=4000&height=3720",
    alt: "Person smiling in a straw hat",
    offset: 130,
  },
  {
    src: "https://framerusercontent.com/images/9Nf1NsDAeaqCIZJKyKJt9WySzUU.png?scale-down-to=512&width=4000&height=3720",
    alt: "Portrait with a relaxed smile",
    offset: 90,
  },
  {
    src: "https://framerusercontent.com/images/vDdOa7FKcujtXGI7fdVBVid14U.png?scale-down-to=512&width=4000&height=3720",
    alt: "Close-up portrait with a flower",
    offset: 42,
  },
  {
    src: "https://framerusercontent.com/images/kmSU6hdkzhNS5PQ1bmue11IMn0.jpg?scale-down-to=512&width=4360&height=6535",
    alt: "Woman smiling in a white shirt",
    offset: 0,
  },
  {
    src: "https://framerusercontent.com/images/ufpB08tvbyVKDXEYOKl4uqJhXJs.jpg?scale-down-to=512&width=3355&height=3874",
    alt: "Woman smiling in glasses",
    offset: 42,
  },
];

const bottomImages: GalleryImage[] = [
  {
    src: "https://framerusercontent.com/images/9ic7evPk4DvIoBgozWQg1fDZuIE.png?scale-down-to=512&width=4000&height=3720",
    alt: "Portrait behind flowers",
    offset: 150,
  },
  {
    src: "https://framerusercontent.com/images/S2KNdtRe7PJjFJQSKKaFNuuGcyI.png?scale-down-to=512&width=4000&height=3720",
    alt: "Artistic dental close-up",
    offset: 110,
  },
  {
    src: "https://framerusercontent.com/images/l4q259ohAEdLXMS86lpXdkAayA.png?scale-down-to=512&width=4000&height=3720",
    alt: "Close-up smile",
    offset: 72,
  },
  {
    src: "https://framerusercontent.com/images/Wm9w0Titxjy6XAvM3P0FDDcAkY.png?scale-down-to=512&width=4000&height=3720",
    alt: "Smiling woman in a hat",
    offset: 30,
  },
  {
    src: "https://framerusercontent.com/images/DSElMra1umqnoCrp69Xr53HPK74.jpg?scale-down-to=512&width=902&height=1200",
    alt: "Woman in a rust coat",
    offset: 0,
  },
  {
    src: "https://framerusercontent.com/images/Zs1QujfiDzWUOfC09CjwpCbZYw.png?scale-down-to=512&width=1200&height=820",
    alt: "Child wearing headphones",
    offset: 30,
  },
  {
    src: "https://framerusercontent.com/images/VM9MXehSaNTr1Vom6whZdtiexE.png?scale-down-to=512&width=4000&height=3720",
    alt: "Portrait with red curly hair",
    offset: 72,
  },
  {
    src: "https://framerusercontent.com/images/SVrX5xqjvsKa9CSi9hSlRgUUUNk.png?scale-down-to=512&width=4000&height=3720",
    alt: "Portrait in a black coat",
    offset: 110,
  },
  {
    src: "https://framerusercontent.com/images/jleAzTR9aogdxlmJxEeppqgJf8E.jpg?scale-down-to=512&width=2672&height=2706",
    alt: "Smiling woman with an orange folder",
    offset: 72,
  },
  {
    src: "https://framerusercontent.com/images/l494jteSePypfdF9PNnXdCl0nZA.jpg?scale-down-to=512&width=5792&height=5792",
    alt: "Smiling man in a dark jacket",
    offset: 30,
  },
  {
    src: "https://framerusercontent.com/images/e7WHDLZDpG8hvJ8CC6C3yhaFC4.jpg?scale-down-to=512&width=3288&height=3456",
    alt: "Smiling woman outdoors",
    offset: 0,
  },
];

function GalleryRail({
  images,
  reverse = false,
}: {
  images: GalleryImage[];
  reverse?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="flex min-w-[1280px] justify-between gap-5 px-3 md:min-w-[1520px] md:gap-7 md:px-6 xl:min-w-[calc(100vw+5rem)]"
      animate={
        shouldReduceMotion
          ? undefined
          : { x: reverse ? ["-2.5rem", "2.5rem"] : ["2.5rem", "-2.5rem"] }
      }
      transition={{
        duration: 18,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "mirror",
      }}
    >
      {images.map((image, index) => (
        <div key={image.src + index} style={{ transform: `translateY(${image.offset}px)` }}>
          <motion.div
            className="relative h-[88px] w-[88px] overflow-hidden rounded-[12px] md:h-[116px] md:w-[116px] lg:h-[132px] lg:w-[132px]"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: index * 0.025 }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 88px, (max-width: 1024px) 116px, 132px"
            />
          </motion.div>
        </div>
      ))}
    </motion.div>
  );
}

export default function SmileGallery() {
  return (
    <section
      id="gallery"
      className="relative isolate min-h-[880px] overflow-hidden bg-background py-12 md:min-h-[1080px] md:py-16 lg:min-h-[1180px]"
    >
      <div className="absolute left-1/2 top-6 h-[215px] w-[calc(100%+8rem)] -translate-x-1/2 overflow-hidden md:top-10 md:h-[250px] lg:h-[270px]">
        <GalleryRail images={topImages} />
      </div>

      <Reveal className="container-content relative z-10 flex min-h-[740px] flex-col items-center justify-center pt-[9.5rem] text-center md:min-h-[900px] md:pt-[10.5rem] lg:min-h-[940px] lg:pt-[11rem]">
        <div className="mb-10 flex items-center gap-3 text-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
          <span className="text-base font-medium">Our Smile Gallery</span>
        </div>

        <h2 className="mb-8 max-w-[68rem] text-balance text-[clamp(2.25rem,3.4vw,3.65rem)] font-medium leading-[1.14] tracking-tight">
          Discover the Beautiful Smiles
          <br className="hidden md:block" /> We&apos;ve Created Over the Years
        </h2>

        <p className="mb-12 max-w-xl text-balance text-lg leading-relaxed text-foreground md:text-xl">
          Check out our gallery featuring real patient transformations,
          <br className="hidden md:block" /> from teeth whitening to complete smile makeovers!
        </p>

        <Link href="#appointment" className="btn btn-primary relative z-20 px-8 py-4">
          Make an Appointment
        </Link>
      </Reveal>

      <div className="absolute -bottom-12 left-1/2 h-[250px] w-[calc(100%+8rem)] -translate-x-1/2 overflow-hidden md:-bottom-10 md:h-[295px] lg:-bottom-6">
        <GalleryRail images={bottomImages} reverse />
      </div>
    </section>
  );
}
