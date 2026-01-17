"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const HeroSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen overflow-hidden bg-gradient-to-br from-black via-[#1a1a1a] to-[#9fc131] flex items-center justify-center pt-20"
    >
      {/* Animated background logos */}
      <div
        className="absolute top-[10%] left-[8%] w-[120px] h-[120px] opacity-20 transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${mousePosition.x * 0.3}px, ${mousePosition.y * 0.2}px) rotate(-12deg)`,
        }}
      >
        <Image
          src="/logo.png"
          alt=""
          width={120}
          height={120}
          className="drop-shadow-2xl animate-[float_8s_ease-in-out_infinite]"
        />
      </div>

      <div
        className="absolute top-[60%] right-[5%] w-[90px] h-[90px] opacity-15 transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${mousePosition.x * -0.2}px, ${mousePosition.y * 0.3}px) rotate(20deg)`,
        }}
      >
        <Image
          src="/logo.png"
          alt=""
          width={90}
          height={90}
          className="drop-shadow-lg animate-[float_6s_ease-in-out_infinite_2s]"
        />
      </div>

      <div
        className="absolute bottom-[15%] left-[12%] w-[70px] h-[70px] opacity-10 transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${mousePosition.x * 0.4}px, ${mousePosition.y * -0.2}px)`,
        }}
      >
        <Image
          src="/logo.png"
          alt=""
          width={70}
          height={70}
          className="drop-shadow-lg animate-[sparkle_4s_ease-in-out_infinite]"
        />
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 text-center relative z-10 py-20">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <Image
            src="/logo.png"
            alt="ReadingStinks"
            width={120}
            height={120}
            className="drop-shadow-2xl"
          />
        </div>

        {/* Headline */}
        <h1 className="font-black text-white text-6xl sm:text-7xl md:text-8xl lg:text-9xl lowercase leading-tight mb-6">
          reading<span className="text-[#9fc131]">stinks</span>
        </h1>

        <p className="text-white/90 text-xl sm:text-2xl md:text-3xl font-medium max-w-3xl mx-auto mb-4">
          turn any pdf into an audiobook
        </p>

        <p className="text-white/60 text-lg sm:text-xl font-normal max-w-2xl mx-auto mb-12">
          ai-powered summaries + text-to-speech + flashcards + quizzes
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-8">
          <a
            href="https://app.readingstinks.com"
            className="w-full sm:w-auto bg-[#9fc131] text-black font-black uppercase tracking-wider px-10 py-5 text-lg hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            🚀 launch web app
          </a>

          <a
            href="https://apps.apple.com/app/readingstinks"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-white text-black font-black uppercase tracking-wider px-10 py-5 text-lg hover:bg-[#9fc131] transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            📱 get ios app
          </a>
        </div>

        {/* Sub-text */}
        <p className="text-white/40 text-sm uppercase tracking-widest">
          free to start • no credit card required
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
