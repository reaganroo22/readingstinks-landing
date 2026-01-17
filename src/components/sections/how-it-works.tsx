"use client";

const steps = [
  {
    icon: "📤",
    title: "upload your pdf",
    description: "drop any document - textbooks, research papers, articles."
  },
  {
    icon: "🤖",
    title: "ai creates audiobook",
    description: "our ai generates intelligent summaries and high-quality audio."
  },
  {
    icon: "🎧",
    title: "listen anywhere",
    description: "download and listen offline. perfect for commutes and studying."
  }
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-white">
      <div className="container">
        <h2 className="text-center mb-16 text-black text-4xl lg:text-5xl font-black lowercase tracking-tight">
          how it works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="text-6xl mb-6">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-black lowercase">
                {step.title}
              </h3>
              <p className="text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
