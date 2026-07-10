"use client";

import Image from "next/image";

const services = [
  {
    icon: "/webdev.png",
    title: "Web Development",
    description:
      "Responsive, fast, production-ready websites and dashboards using React, Next.js, and Tailwind CSS.",
  },
  {
    icon: "/uiux.png",
    title: "UI/UX Design",
    description:
      "User-centered design solutions that enhance usability and engagement.",
  },
  {
    icon: "/android.png",
    title: "Android Development",
    description:
      "Native and cross-platform Android apps designed for smooth, intuitive user experiences.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative flex items-center justify-center overflow-hidden px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24 xl:px-24"
    >
      {/* Container */}
      <div className="relative mx-auto w-full max-w-[1400px]">
        <div className="flex flex-col items-center justify-center text-center">
          <span className="inline-flex rounded-full border border-[#1A1A1A]/10 bg-white/40 px-6 py-2 text-xs font-bold uppercase tracking-[0.34em] text-[#D4755A] shadow-sm">
            Services
          </span>

          <h2 className="mt-6 max-w-3xl text-3xl font-black leading-[1.1] tracking-[-0.02em] text-[#1A1A1A] sm:text-4xl lg:text-5xl">
            What I can build
            <br />
            <span className="text-[#D4755A]">for you.</span>
          </h2>

          <p className="mt-5 max-w-160 text-base leading-relaxed text-[#1A1A1A]/70 sm:text-lg">
            I help turn ideas into clean, scalable digital products across web,
            backend, and Android.
          </p>

          {/* Service cards grid */}
          <div className="mt-10 grid w-full grid-cols-1 items-stretch gap-x-8 gap-y-8 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="relative flex h-full w-full max-w-[420px] justify-self-center"
              >
                {/* Card — flex column, everything centered, fills full height */}
                <div className="relative flex w-full flex-1 flex-col items-center overflow-visible rounded-[32px] border border-white/50 bg-white/50 px-8 pb-10 pt-10 text-center shadow-[0_25px_50px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-[20px] transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_35px_70px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.75)]">
                  {/* Icon — transparent, dead center */}
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full sm:h-24 sm:w-24">
                    <Image
                      src={service.icon}
                      alt={`${service.title} icon`}
                      width={64}
                      height={64}
                      className="h-14 w-auto max-w-14 object-contain object-center sm:h-16 sm:max-w-16"
                    />
                  </div>

                  {/* Heading — plain text, no box */}
                  <h3 className="mt-5 text-xl font-bold text-[#1A1A1A] sm:text-2xl lg:text-3xl">
                    {service.title}
                  </h3>

                  <p className="mt-4 max-w-[340px] text-base leading-relaxed text-[#1A1A1A]/70">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
