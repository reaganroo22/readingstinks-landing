import Link from "next/link";

const Footer = () => {
  return (
    <footer id="footer" className="w-full bg-black py-20">
      <div className="container flex flex-col items-center justify-center gap-10">
        <Link href="/" className="flex items-center gap-3">
          <span className="text-white font-black text-3xl tracking-tight lowercase">
            readingstinks
          </span>
        </Link>
        <nav className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
          <a href="#how-it-works" className="text-base font-medium text-white lowercase transition-colors hover:text-white/80">
            how it works
          </a>
          <a href="#features" className="text-base font-medium text-white lowercase transition-colors hover:text-white/80">
            features
          </a>
          <a href="#faq" className="text-base font-medium text-white lowercase transition-colors hover:text-white/80">
            faq
          </a>
        </nav>
        <p className="text-center text-sm font-medium tracking-wide text-white/40">
          support@readingstinks.com
        </p>
        <p className="text-center text-sm font-medium tracking-wide text-white/40">
          made with ❤️ by readingstinks
        </p>
      </div>
    </footer>
  );
};

export default Footer;
