import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Now | Bare Skin & Aesthetics",
  description: "Book your aesthetic treatment or consultation at Bare Skin & Aesthetics in Gold Coast",
};

export default function BookPage() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-20 bg-gradient-to-br from-brand-cream to-brand-pink">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-serif text-brand-brown mb-6">
            Book Your Treatment
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Choose your preferred booking method below
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Online Booking */}
              <div className="bg-gradient-to-br from-brand-pink to-brand-rose text-white rounded-3xl p-8 shadow-xl">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-serif mb-4">Online Booking</h2>
                <p className="text-white/90 mb-6 text-lg">
                  Book instantly 24/7 through our online booking system. Choose your treatment, select your preferred time, and confirm.
                </p>
                <div className="bg-white/10 rounded-xl p-6 mb-6">
                  <h3 className="font-semibold mb-3">Benefits:</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Instant confirmation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>See real-time availability</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Manage your bookings</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Automatic reminders</span>
                    </li>
                  </ul>
                </div>
                <button className="w-full bg-white text-brand-rose px-8 py-4 rounded-full hover:bg-brand-cream transition-all duration-300 font-medium shadow-lg">
                  Book Online Now
                </button>
              </div>

              {/* Call to Book */}
              <div className="bg-gradient-to-br from-brand-cream to-white rounded-3xl p-8 shadow-xl border-2 border-brand-pink">
                <div className="w-16 h-16 bg-brand-rose/20 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-brand-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-serif text-brand-brown mb-4">Call Us</h2>
                <p className="text-gray-700 mb-6 text-lg">
                  Prefer to speak with us? Call our friendly team to discuss your needs and book the perfect treatment.
                </p>
                <div className="bg-brand-rose/5 rounded-xl p-6 mb-6">
                  <h3 className="font-semibold text-brand-brown mb-3">Why call?</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-brand-rose mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Get personalized recommendations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-brand-rose mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Ask questions about treatments</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-brand-rose mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Discuss package options</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-brand-rose mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Book multiple appointments</span>
                    </li>
                  </ul>
                </div>
                <a
                  href="tel:0755989999"
                  className="block w-full bg-brand-rose text-white px-8 py-4 rounded-full hover:bg-brand-nude transition-all duration-300 font-medium shadow-lg text-center text-xl"
                >
                  07 5598 9999
                </a>
                <p className="text-sm text-gray-600 mt-4 text-center">
                  Mon-Fri: 9am-6pm • Sat: 9am-4pm
                </p>
              </div>
            </div>

            {/* First Time Client */}
            <div className="mt-12 bg-accent-gold/10 rounded-3xl p-8 border-2 border-accent-gold/30">
              <div className="text-center max-w-3xl mx-auto">
                <h3 className="text-2xl font-serif text-brand-brown mb-4">First Time at Bare?</h3>
                <p className="text-gray-700 mb-6">
                  We recommend starting with our <strong>New Client Consultation ($99)</strong> to assess your skin and create a personalized treatment plan. $50 of your consultation fee is redeemable on products or treatments booked within 4 weeks.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="bg-brand-brown text-white px-8 py-3 rounded-full hover:bg-brand-taupe transition-all font-medium">
                    Book New Client Consultation
                  </button>
                  <a href="/treatments/new-clients" className="bg-white text-brand-brown px-8 py-3 rounded-full hover:bg-brand-cream transition-all font-medium border-2 border-brand-brown">
                    Learn More
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
