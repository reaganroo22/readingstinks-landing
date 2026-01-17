"use client";

const DemoShowcase = () => {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-black text-5xl lg:text-6xl font-black lowercase mb-6 text-center">
            how it works
          </h2>
          <p className="text-gray-600 text-xl text-center mb-16 max-w-2xl mx-auto">
            three simple steps to transform your reading into listening
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-black rounded-full flex items-center justify-center text-4xl">
                📄
              </div>
              <div className="inline-block bg-[#9fc131] text-black font-black px-4 py-1 text-sm uppercase mb-4">
                step 1
              </div>
              <h3 className="text-2xl font-bold text-black mb-3 lowercase">
                upload your pdf
              </h3>
              <p className="text-gray-600">
                drag & drop any pdf document—textbooks, research papers, articles, ebooks
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-black rounded-full flex items-center justify-center text-4xl">
                🤖
              </div>
              <div className="inline-block bg-[#9fc131] text-black font-black px-4 py-1 text-sm uppercase mb-4">
                step 2
              </div>
              <h3 className="text-2xl font-bold text-black mb-3 lowercase">
                ai processes it
              </h3>
              <p className="text-gray-600">
                our ai creates intelligent summaries, flashcards, quizzes & high-quality audio
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-black rounded-full flex items-center justify-center text-4xl">
                🎧
              </div>
              <div className="inline-block bg-[#9fc131] text-black font-black px-4 py-1 text-sm uppercase mb-4">
                step 3
              </div>
              <h3 className="text-2xl font-bold text-black mb-3 lowercase">
                listen & learn
              </h3>
              <p className="text-gray-600">
                download your audiobook and study materials—listen offline anywhere, anytime
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoShowcase;
