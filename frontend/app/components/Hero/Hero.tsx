

"use client";

import Image from "next/image";
import Link from "next/link";


export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-6rem)] items-center overflow-hidden py-10 sm:py-12"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* ================= LEFT SIDE — IMAGE ================= */}
        <div className="relative flex justify-center">
          <div className="absolute left-0 top-8 h-20 w-20 rounded-full bg-[#D9E4D0]" />
          <div className="absolute bottom-6 right-2 h-28 w-28 rounded-full bg-[#E8AE97]" />

          <div className="relative z-10 overflow-hidden rounded-4xl shadow-2xl">
            <Image
              src="/profile.png"
              alt="Prathmesh Nomulwar"
              width={420}
              height={340}
              priority
              className="h-[340px] w-full max-w-[300px] object-cover sm:h-[420px] sm:max-w-85 lg:h-130 lg:max-w-97.5"
            />
          </div>
        </div>

        {/* ================= RIGHT SIDE — CONTENT ================= */}
        <div className="relative flex max-w-150 flex-col justify-center lg:top-7">
          {/* Tag */}
          <span className="mb-4 inline-flex w-fit rounded-full bg-[#D4755A]/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-[#D4755A] sm:mb-6">
            Web & Android Developer
          </span>

          {/* Heading */}
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-[#1A1A1A] sm:text-5xl md:text-6xl lg:text-7xl">
            I Build Apps That
            <br />
            Actually{" "}

            <span className="relative inline-block text-[#D4755A]">
              Ship.
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 12"
                fill="none"
              >
                <path
                  d="M2 9C40 3 160 3 198 9"
                  stroke="#D4755A"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          {/* Paragraph */}
          <p className="mt-5 max-w-140 text-base leading-8 text-gray-600 sm:mt-6 sm:text-[21px] sm:leading-10">
            I&apos;m <strong>Prathmesh</strong>, a Full Stack Developer building
            fast, scalable web & Android applications using React, Next.js,

            Node.js and Jetpack Compose for startups and businesses that need
            modern, high-performance digital products.
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-5 sm:mt-8">
            <Link
              href="/about"
              className="flex h-14 min-w-55 items-center justify-center rounded-xl bg-[#D4755A] text-[18px] font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#C86549] hover:shadow-lg"
            >
              All About Me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
