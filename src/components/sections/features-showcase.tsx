"use client";

import Image from "next/image";

const features = [
  {
    title: "ai summaries",
    description: "intelligent condensation of key points and main ideas",
    icon: "🧠",
  },
  {
    title: "text-to-speech",
    description: "natural, high-quality voice narration of your documents",
    icon: "🔊",
  },
  {
    title: "flashcards",
    description: "auto-generated study cards for active recall",
    icon: "📇",
  },
  {
    title: "quizzes",
    description: "test your understanding with ai-generated questions",
    icon: "✅",
  },
  {
    title: "offline mode",
    description: "download everything and study without internet",
    icon: "📲",
  },
  {
    title: "multiple formats",
    description: "support for pdf, epub, docx, and more coming soon",
    icon: "📚",
  },
];

const FeaturesShowcase = () => {
  return (
    <section className="bg-black py-20 md:py-32 relative overflow-hidden">
      {/* Background logo watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
        <Image
          src="/logo.png"
          alt=""
          width={600}
          height={600}
          className="blur-sm"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-white text-5xl lg:text-6xl font-black lowercase mb-6 text-center">
          packed with features
        </h2>
        <p className="text-white/60 text-xl text-center mb-16 max-w-2xl mx-auto">
          everything you need to transform reading into an engaging audio experience
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border-2 border-white/10 p-8 hover:border-[#9fc131] transition-all duration-300 hover:bg-white/10 group"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 lowercase">
                {feature.title}
              </h3>
              <p className="text-white/70">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesShowcase;
