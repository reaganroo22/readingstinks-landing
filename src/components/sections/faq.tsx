"use client";

const faqs = [
  {
    q: "what is readingstinks?",
    a: "readingstinks transforms any pdf into an intelligent audiobook using ai. get summaries, flashcards, quizzes, and high-quality text-to-speech for easier learning.",
  },
  {
    q: "what file formats are supported?",
    a: "currently we support pdf files. we're working on adding support for epub, docx, and other formats soon.",
  },
  {
    q: "how accurate is the ai summary?",
    a: "our ai uses google gemini and openai to create accurate, concise summaries. it extracts key points while preserving the document's meaning.",
  },
  {
    q: "can i listen offline?",
    a: "yes! once your audiobook is generated, you can download it and listen completely offline.",
  },
  {
    q: "how much does it cost?",
    a: "readingstinks offers a free tier with limited conversions. premium plans unlock unlimited audiobooks and advanced features.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="bg-white py-20 md:py-32">
      <div className="container">
        <h2 className="text-center mb-16 text-black text-4xl lg:text-5xl font-black lowercase tracking-tight">
          faq
        </h2>
        <div className="mx-auto mt-8 max-w-3xl space-y-4">
          {faqs.map((item, idx) => (
            <details
              key={idx}
              className="group rounded-2xl border-2 border-black/10 bg-white p-6 hover:border-[#9fc131] transition-all"
            >
              <summary className="cursor-pointer list-none text-xl font-bold lowercase text-black flex items-center justify-between">
                <span>{item.q}</span>
                <span className="ml-4 text-[#9fc131] transition-transform group-open:rotate-180">
                  ▾
                </span>
              </summary>
              <p className="mt-4 text-gray-700 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
