import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Motion";
import AboutStatement from "@/components/AboutStatement";

const statistics = [
  { value: "1200+", label: "Patients Served" },
  { value: "85+", label: "Active Partner Clinics" },
  { value: "60+", label: "Ongoing Dental Partners" },
  { value: "94%", label: "Client Satisfaction Score" },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-lg bg-background py-24 md:py-32 lg:py-40"
    >
      <div className="container-content">
        <div className="grid gap-12 lg:grid-cols-[minmax(150px,230px)_minmax(0,1fr)] lg:gap-16">
          <Reveal className="pt-3" y={18}>
            <p className="flex max-w-[118px] items-center gap-3 border-b border-border pb-7 text-base font-medium text-foreground">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-foreground" />
              About
            </p>
          </Reveal>

          <Reveal delay={0.08} y={30}>
            <AboutStatement />
          </Reveal>
        </div>

        <div className="mt-20 grid items-stretch gap-10 md:mt-28 lg:pl-[246px] lg:grid-cols-[minmax(0,445px)_minmax(0,1fr)] lg:gap-10">
          <Reveal y={28}>
            <div className="relative aspect-[0.86] overflow-hidden rounded-[14px]">
              <Image
                src="https://framerusercontent.com/images/SumQrv8xqeTp8h32OOjvFSMmg.png?width=1800&height=2548"
                alt="Patient smiling confidently after receiving dental care"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1023px) 100vw, 445px"
              />
            </div>
          </Reveal>

          <Reveal
            className="flex flex-col items-start justify-between gap-10 py-1 lg:py-2"
            delay={0.1}
            y={28}
          >
            <div className="space-y-7 text-[clamp(1.05rem,1.2vw,1.18rem)] leading-[1.58] text-muted-foreground">
              <p>
                At OralCare, we make dental care simple, comfortable, and
                trustworthy. Our focus is on personalized treatments, modern
                technology, and gentle care so every visit feels stress-free
                and effective.
              </p>
              <p>
                From routine checkups to advanced procedures, we are here to
                protect your smile and boost your confidence. Great oral health
                starts with care you can trust.
              </p>
            </div>

            <Link href="#appointment" className="btn btn-primary px-7 py-4">
              About OralCare
            </Link>
          </Reveal>
        </div>

        <Reveal
          className="mt-20 grid grid-cols-2 gap-x-8 gap-y-12 md:mt-28 md:grid-cols-4 md:gap-8 lg:mt-32"
          delay={0.12}
          y={22}
        >
          {statistics.map((statistic) => (
            <div key={statistic.label}>
              <p className="font-heading text-[clamp(2.55rem,3.1vw,3.25rem)] font-medium leading-none tracking-tight text-foreground">
                {statistic.value}
              </p>
              <p className="mt-7 text-base text-muted-foreground md:text-lg">
                {statistic.label}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
