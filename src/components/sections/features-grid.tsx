"use client";

const features = [
  {
    title: "turn documents into audiobooks",
    description: "summarize & study with ease.",
    icon: "📚",
    bgColor: "#9fc131",
  },
  {
    title: "organize & select your documents",
    description: "easily browse and pick pdfs.",
    icon: "📱",
    bgColor: "#9fc131",
  },
  {
    title: "track your progress & listen",
    description: "view processing status in real-time.",
    icon: "⏯️",
    bgColor: "#9fc131",
  },
  {
    title: "customize your listening",
    description: "choose summary styles, flashcards, and audio options.",
    icon: "🎨",
    bgColor: "#9fc131",
  },
  {
    title: "effortless quiz & study",
    description: "reinforce knowledge with generated flashcards and quizzes.",
    icon: "🎯",
    bgColor: "#9fc131",
  },
];

const FeaturesGrid = () => {
  return (
    <section id="features" className="py-20 md:py-32 bg-black">
      <div className="container mx-auto px-6">
        <h2 className="text-white text-4xl lg:text-5xl font-black lowercase text-center mb-16 tracking-tight">
          features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-2xl p-8 lg:p-12 min-h-[400px] flex flex-col justify-between transform hover:scale-105 transition-transform duration-300"
              style={{ backgroundColor: feature.bgColor }}
            >
              <div>
                <div className="text-6xl mb-6">{feature.icon}</div>
                <h3 className="text-2xl lg:text-3xl font-black text-black mb-4 leading-tight lowercase">
                  {feature.title}
                </h3>
                <p className="text-black text-lg opacity-90">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
