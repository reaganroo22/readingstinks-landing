"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const navItems = [
  { name: 'how it works', href: '#how-it-works' },
  { name: 'features', href: '#features' },
  { name: 'faq', href: '#faq' },
];

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-black/95 backdrop-blur-sm border-b border-[#9fc131]/20' : 'bg-black'
    }`}>
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="ReadingStinks" width={40} height={40} className="w-10 h-10" />
            <span className="text-white font-black text-xl lg:text-2xl lowercase">
              readingstinks
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-white text-sm font-medium lowercase hover:text-[#9fc131] transition-colors"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://apps.apple.com/app/readingstinks"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#9fc131] text-black px-6 py-2 font-bold uppercase text-sm hover:bg-white transition-all transform hover:scale-105"
            >
              get app
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
