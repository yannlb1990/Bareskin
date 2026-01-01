import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Approach to Skin | Bare Skin & Aesthetics",
  description: "Holistic skincare approach addressing internal health, lifestyle, and habits alongside professional treatments in Gold Coast",
};

export default function ApproachPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-cream to-brand-pink py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-serif text-brand-brown mb-6">
              Why It Happens:<br />Your Skin Reflects Your Health
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Your skin isn't just a surface — it's a mirror of what's happening inside your body
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                Breakouts, congestion, sensitivity, or dullness often signal imbalances beneath the surface. At Bare, we don't just treat symptoms — we address the root causes.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-16">
                <div className="bg-brand-cream/50 rounded-2xl p-8">
                  <div className="w-16 h-16 bg-brand-rose rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-serif text-brand-brown mb-4">Hormones</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Fluctuations can trigger breakouts and oiliness. We help you understand your hormonal patterns and support balance through targeted treatments and lifestyle guidance.
                  </p>
                </div>

                <div className="bg-accent-sage/20 rounded-2xl p-8">
                  <div className="w-16 h-16 bg-accent-sage rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-serif text-brand-brown mb-4">Nutrition & Gut Health</h3>
                  <p className="text-gray-700 leading-relaxed">
                    What you eat (and how your body absorbs it) affects skin inflammation and repair. We provide guidance on supporting your skin from the inside out.
                  </p>
                </div>

                <div className="bg-brand-pink/30 rounded-2xl p-8">
                  <div className="w-16 h-16 bg-brand-rose rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-serif text-brand-brown mb-4">Stress & Lifestyle</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Chronic stress, lack of sleep, or overexertion can weaken your barrier and slow healing. Our holistic approach includes stress management techniques.
                  </p>
                </div>

                <div className="bg-brand-nude/20 rounded-2xl p-8">
                  <div className="w-16 h-16 bg-brand-nude rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-serif text-brand-brown mb-4">Environmental Factors</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Pollution, climate, and sun exposure can challenge your skin's natural defences. We create customized protection and repair protocols.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-brand-cream to-white rounded-3xl p-12 my-16 border border-brand-pink">
                <h2 className="text-3xl font-serif text-brand-brown mb-6">Our Holistic Philosophy</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  By addressing your <strong>internal health, lifestyle, and habits</strong> alongside professional corneotherapy-based treatments, we help your skin not only look better but function better — giving you long-term resilience and radiance.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  This is more than skincare. It's a commitment to understanding your whole self — because when you feel good from within, it shows.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-20 bg-gradient-to-br from-brand-pink to-brand-rose text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-serif mb-12 text-center">What Makes Us Different</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3">Personalized Care</h3>
                <p className="text-white/90">
                  Every treatment plan is customized to your unique skin type, concerns, and lifestyle
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3">Corneotherapy Focus</h3>
                <p className="text-white/90">
                  Science-backed treatments that strengthen your skin barrier and support natural healing
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3">Long-term Results</h3>
                <p className="text-white/90">
                  We focus on sustainable improvements, not quick fixes that compromise skin health
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif text-brand-brown mb-6">
            Ready to Start Your Skin Journey?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Book a consultation to discover how our holistic approach can transform your skin
          </p>
          <Link
            href="/book"
            className="inline-block bg-brand-rose text-white px-8 py-4 rounded-full hover:bg-brand-nude transition-all duration-300 font-medium shadow-lg"
          >
            Book Your Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
