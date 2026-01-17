"use client";

import Image from "next/image";

const CtaFinal = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-black via-[#1a1a1a] to-[#9fc131] py-32">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <Image
              src="/logo.png"
              alt="ReadingStinks"
              width={100}
              height={100}
              className="drop-shadow-2xl"
            />
          </div>

          <h2 className="text-white text-5xl sm:text-6xl md:text-7xl font-black lowercase mb-6">
            stop reading.<br />start listening.
          </h2>

          <p className="text-white/80 text-xl sm:text-2xl mb-12 max-w-2xl mx-auto">
            join thousands of students and professionals who learn faster with audiobooks
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <a
              href="https://app.readingstinks.com"
              className="w-full sm:w-auto bg-[#9fc131] text-black font-black uppercase tracking-wider px-12 py-6 text-xl hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              try it free →
            </a>

            <a
              href="https://apps.apple.com/app/readingstinks"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-transparent text-white border-4 border-white font-black uppercase tracking-wider px-12 py-6 text-xl hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105"
            >
              download app
            </a>
          </div>

          <p className="text-white/40 text-sm uppercase tracking-widest mt-8">
            no credit card • instant access • cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
};

export default CtaFinal;
