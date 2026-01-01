import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Treatments | Bare Skin & Aesthetics Gold Coast",
  description: "Advanced aesthetic treatments including skin needling, liquid needling, facials, and consultations in Currumbin, Gold Coast",
};

const treatments = [
  {
    category: "Advanced Facials",
    items: [
      {
        name: "Liquid Needling Skin Rejuvenation",
        slug: "liquid-needling",
        duration: "45 minutes",
        price: "$349",
        description: "Bio micro-needles stimulate collagen, improve texture, and boost hydration with optional PDRN for enhanced results.",
        ideal: "Fine lines, uneven tone, dehydration, mild scarring, loss of firmness",
      },
      {
        name: "Skin Needling",
        slug: "skin-needling",
        duration: "45 minutes",
        price: "$299",
        description: "Micro-channels trigger natural healing to smooth fine lines, reduce pigmentation, and minimize enlarged pores. Covers face, neck, and décolletage.",
        ideal: "Fine lines, pigmentation, acne scars, enlarged pores, loss of elasticity",
      },
      {
        name: "Plasma Glow Facial",
        slug: "plasma-glow",
        duration: "45 minutes",
        price: "$349",
        description: "Reveal radiant, healthy skin with double cleanse, enzyme peel, and maximum absorption of active ingredients.",
        ideal: "Dull skin, uneven texture, congestion, need for deep hydration",
      },
      {
        name: "Buccal Sculpt & Contour Facial",
        slug: "buccal-sculpt",
        duration: "45 minutes",
        price: "$249",
        description: "Internal facial massage technique to sculpt, lift, and reduce tension while promoting lymphatic drainage.",
        ideal: "Facial tension, TMJ, puffiness, loss of definition, tired appearance",
      },
    ],
  },
  {
    category: "Consultations & Starter Treatments",
    items: [
      {
        name: "Acne Skin Consultation + Clear Skin Facial",
        slug: "acne-consultation-facial",
        duration: "75 minutes",
        price: "$229",
        description: "Comprehensive consultation with customized acne-targeting facial. Includes cleansing, anti-inflammatory products, massage, and LED therapy.",
        ideal: "Acne-prone skin, congestion, inflammation",
        redeemable: true,
      },
      {
        name: "Skin Consultation + Barrier Repair Facial",
        slug: "barrier-repair",
        duration: "75 minutes",
        price: "$199",
        description: "Assessment plus facial to purify, calm, and balance using barrier-supporting products, massage, and LED therapy.",
        ideal: "Sensitive skin, redness, compromised barrier, dehydration",
        redeemable: true,
      },
      {
        name: "Skin Consultation & Product Trial",
        slug: "product-trial",
        duration: "45 minutes",
        price: "$99",
        description: "Discuss skin concerns and receive a personalized plan. Includes mini facial and customized at-home care plan.",
        redeemable: true,
        note: "$50 of $99 fee redeemable on products or treatments within 4 weeks",
      },
      {
        name: "Acne Skin Consultation & Product Trial",
        slug: "acne-product-trial",
        duration: "45 minutes",
        price: "$99",
        description: "Acne-focused consultation with mini facial using Dermaviduals products and customized care plan.",
        redeemable: true,
        note: "$50 of $99 fee redeemable on products or treatments within 4 weeks",
      },
      {
        name: "Online Skin Consultation",
        slug: "online-consultation",
        duration: "45 minutes",
        price: "From $179",
        description: "Fully personalized, holistic skin plan from home. Includes skin profile review, photo assessment, and product recommendations.",
        ideal: "Remote clients, initial assessment, follow-up planning",
      },
    ],
  },
];

export default function TreatmentsPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-cream to-brand-pink py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-serif text-brand-brown mb-6">
            Our Treatments
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Advanced aesthetic treatments combining clinical expertise with holistic wellness for transformative results
          </p>
        </div>
      </section>

      {/* Treatments List */}
      {treatments.map((category, idx) => (
        <section key={idx} className={`py-20 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-serif text-brand-brown mb-12 text-center">
              {category.category}
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {category.items.map((treatment, tidx) => (
                <div
                  key={tidx}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
                >
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-serif text-brand-brown flex-1">
                        {treatment.name}
                      </h3>
                      <span className="text-2xl font-bold text-brand-rose ml-4">
                        {treatment.price}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {treatment.duration}
                      </span>
                    </div>

                    <p className="text-gray-700 mb-4 leading-relaxed">
                      {treatment.description}
                    </p>

                    {treatment.ideal && (
                      <div className="bg-brand-cream/50 rounded-lg p-4 mb-4">
                        <p className="text-sm font-semibold text-brand-brown mb-1">Ideal for:</p>
                        <p className="text-sm text-gray-700">{treatment.ideal}</p>
                      </div>
                    )}

                    {treatment.note && (
                      <div className="bg-accent-gold/10 rounded-lg p-4 mb-4 border border-accent-gold/30">
                        <p className="text-sm text-brand-brown">
                          <span className="font-semibold">✨ Special Offer:</span> {treatment.note}
                        </p>
                      </div>
                    )}

                    <div className="flex gap-4 mt-6">
                      <Link
                        href={`/treatments/${treatment.slug}`}
                        className="flex-1 bg-brand-rose text-white px-6 py-3 rounded-full hover:bg-brand-nude transition-all text-center font-medium"
                      >
                        Learn More
                      </Link>
                      <Link
                        href="/book"
                        className="flex-1 bg-brand-brown text-white px-6 py-3 rounded-full hover:bg-brand-taupe transition-all text-center font-medium"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="py-20 bg-brand-brown text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif mb-6">Not Sure Which Treatment Is Right?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Book a consultation and let's create a personalized treatment plan for your skin goals
          </p>
          <Link
            href="/treatments/consultations"
            className="inline-block bg-brand-cream text-brand-brown px-8 py-4 rounded-full hover:bg-white transition-all duration-300 font-medium shadow-lg"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
