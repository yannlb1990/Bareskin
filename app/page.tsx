import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-cream to-brand-pink">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-40"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-serif text-brand-brown mb-6 animate-fadeIn">
            Your Skin Reflects<br />Your Health
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
            Holistic aesthetic treatments combining clinical expertise with natural wellness for radiant, healthy skin
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/book"
              className="bg-brand-rose text-white px-8 py-4 rounded-full hover:bg-brand-nude transition-all duration-300 font-medium shadow-lg hover:shadow-xl text-lg"
            >
              Book Your Consultation
            </Link>
            <Link
              href="/treatments"
              className="bg-white text-brand-brown px-8 py-4 rounded-full hover:bg-brand-cream transition-all duration-300 font-medium shadow-lg hover:shadow-xl text-lg border-2 border-brand-rose"
            >
              Explore Treatments
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-brand-rose" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Professional Treatments</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-brand-rose" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Holistic Approach</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-brand-rose" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Gold Coast & Northern Rivers</span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-brand-brown" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Featured Treatments */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-brand-brown mb-4">
              Signature Treatments
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Advanced aesthetic treatments designed to address your unique skin concerns
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Treatment Card 1 */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
              <div className="h-64 bg-gradient-to-br from-brand-cream to-brand-pink relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl">✨</div>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif text-brand-brown mb-3">Skin Needling</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Stimulate collagen production for smoother, firmer, more youthful skin. Reduces fine lines and improves texture.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-semibold text-brand-rose">From $299</span>
                  <Link href="/treatments/skin-needling" className="text-brand-rose hover:text-brand-nude font-medium flex items-center gap-2">
                    Learn More
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Treatment Card 2 */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
              <div className="h-64 bg-gradient-to-br from-brand-pink to-brand-rose relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl">💫</div>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif text-brand-brown mb-3">Liquid Needling</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Bio micro-needles boost collagen and hydration for radiant skin. Enhanced absorption with optional PDRN.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-semibold text-brand-rose">From $349</span>
                  <Link href="/treatments/liquid-needling" className="text-brand-rose hover:text-brand-nude font-medium flex items-center gap-2">
                    Learn More
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Treatment Card 3 */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
              <div className="h-64 bg-gradient-to-br from-brand-rose to-brand-nude relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl">🌟</div>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif text-brand-brown mb-3">Plasma Glow Facial</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Reveal radiant, healthy skin with double cleanse, enzyme peel, and active ingredient absorption.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-semibold text-brand-rose">From $349</span>
                  <Link href="/treatments/plasma-glow" className="text-brand-rose hover:text-brand-nude font-medium flex items-center gap-2">
                    Learn More
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/treatments"
              className="inline-block bg-brand-brown text-white px-8 py-4 rounded-full hover:bg-brand-taupe transition-all duration-300 font-medium shadow-lg"
            >
              View All Treatments
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-gradient-to-br from-brand-cream to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-brand-brown mb-6">
                Why It Happens:<br />Your Skin Reflects Your Health
              </h2>
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                Your skin isn't just a surface — it's a mirror of what's happening inside your body. Breakouts, congestion, sensitivity, or dullness often signal imbalances beneath the surface.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-rose/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-brand-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-brown text-lg mb-1">Hormones</h3>
                    <p className="text-gray-600">Fluctuations can trigger breakouts and oiliness</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-rose/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-brand-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-brown text-lg mb-1">Nutrition & Gut Health</h3>
                    <p className="text-gray-600">What you eat affects skin inflammation and repair</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-rose/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-brand-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-brown text-lg mb-1">Stress & Lifestyle</h3>
                    <p className="text-gray-600">Chronic stress weakens your barrier and slows healing</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-rose/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-brand-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-brown text-lg mb-1">Environmental Factors</h3>
                    <p className="text-gray-600">Pollution, climate, and sun exposure challenge defences</p>
                  </div>
                </div>
              </div>
              <Link
                href="/approach"
                className="inline-block bg-brand-rose text-white px-8 py-4 rounded-full hover:bg-brand-nude transition-all duration-300 font-medium shadow-lg"
              >
                Our Holistic Approach
              </Link>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-pink/50 to-brand-rose/50"></div>
            </div>
          </div>
        </div>
      </section>

      {/* New Client Offer */}
      <section className="py-20 bg-brand-brown text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">
              New to Bare?
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Start your skin journey with a personalized consultation and mini facial
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-white/20">
              <div className="text-5xl font-serif text-brand-cream mb-4">$99</div>
              <p className="text-lg text-gray-200 mb-6">
                Includes 45-minute consultation + mini facial using premium Dermaviduals products + customized at-home care plan
              </p>
              <p className="text-sm text-gray-300">
                <span className="font-semibold text-brand-cream">$50 of your $99 fee is redeemable</span> on products or treatments booked within four weeks
              </p>
            </div>
            <Link
              href="/treatments/new-clients"
              className="inline-block bg-brand-cream text-brand-brown px-8 py-4 rounded-full hover:bg-white transition-all duration-300 font-medium shadow-lg text-lg"
            >
              Book Your New Client Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Membership Teaser */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-serif text-brand-brown mb-4">
                Membership Benefits
              </h2>
              <p className="text-gray-600 text-lg">
                Save on treatments, enjoy priority booking, and invest in your skin long-term
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-brand-cream to-white rounded-2xl p-8 border-2 border-brand-pink">
                <h3 className="text-2xl font-serif text-brand-brown mb-4">Glow Starter</h3>
                <div className="text-4xl font-bold text-brand-rose mb-4">$99<span className="text-lg font-normal text-gray-600">/month</span></div>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-brand-rose mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>1 signature facial monthly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-brand-rose mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>10% off all treatments</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-brand-rose mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Priority booking</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-brand-pink to-brand-rose rounded-2xl p-8 border-2 border-brand-rose transform md:scale-105 shadow-xl">
                <div className="bg-brand-brown text-white text-xs font-semibold px-3 py-1 rounded-full inline-block mb-4">MOST POPULAR</div>
                <h3 className="text-2xl font-serif text-white mb-4">Radiance VIP</h3>
                <div className="text-4xl font-bold text-white mb-4">$249<span className="text-lg font-normal text-white/80">/month</span></div>
                <ul className="space-y-3 text-white">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>1 advanced facial monthly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Quarterly add-ons included</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>15% off all services</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>20% off retail products</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-brand-nude to-brand-taupe rounded-2xl p-8 border-2 border-brand-nude text-white">
                <h3 className="text-2xl font-serif mb-4">Elite Transformation</h3>
                <div className="text-4xl font-bold mb-4">$499<span className="text-lg font-normal text-white/80">/month</span></div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Customized treatment plan</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>2 advanced treatments monthly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>20% off all services</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Exclusive early access</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-center mt-12">
              <Link
                href="/membership"
                className="inline-block bg-brand-rose text-white px-8 py-4 rounded-full hover:bg-brand-nude transition-all duration-300 font-medium shadow-lg"
              >
                Learn More About Membership
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-brand-pink to-brand-rose">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Ready to Transform Your Skin?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Book your consultation today and discover the difference holistic skincare can make
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/book"
              className="inline-block bg-white text-brand-rose px-8 py-4 rounded-full hover:bg-brand-cream transition-all duration-300 font-medium shadow-lg text-lg"
            >
              Book Now
            </Link>
            <a
              href="tel:0755989999"
              className="inline-block bg-brand-brown text-white px-8 py-4 rounded-full hover:bg-brand-taupe transition-all duration-300 font-medium shadow-lg text-lg"
            >
              Call 07 5598 9999
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
