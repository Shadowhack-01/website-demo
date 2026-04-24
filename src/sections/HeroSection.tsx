import { useInView } from '../hooks/useInView';

const WHATSAPP_NUMBER = '2349032809424';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi, I'm interested in buying a car from Weststar Associates Limited.`;

export default function HeroSection() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center z-[1]"
    >
      {/* Gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(5,5,5,0.3) 0%, rgba(5,5,5,0.7) 60%, #050505 100%)',
        }}
      />

      <div className="relative max-w-[900px] mx-auto px-6 text-center pt-20 pb-16">
        {/* Badge row */}
        <div
          className={`flex flex-wrap items-center justify-center gap-3 mb-8 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          {['PAY IN INSTALLMENTS', 'VERIFIED VEHICLES ONLY', 'DELIVERY NATIONWIDE'].map(
            (badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-2 border border-[#333333] bg-[rgba(26,26,26,0.6)] px-3.5 py-1.5 text-[11px] uppercase text-[#a0a0a0] tracking-wide"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00]" />
                {badge}
              </span>
            )
          )}
        </div>

        {/* Headline */}
        <h1 className="font-heading font-extrabold text-5xl md:text-7xl uppercase leading-[1.05] tracking-[-0.02em] text-white">
          <span
            className={`block transition-all duration-[800ms] ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '400ms' }}
          >
            OWN LUXURY.
          </span>
          <span
            className={`block text-[#ccff00] transition-all duration-[800ms] ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '550ms' }}
          >
            DRIVE AUTHORITY.
          </span>
        </h1>

        {/* Subtext */}
        <p
          className={`mt-5 text-lg text-[#a0a0a0] max-w-[560px] mx-auto leading-relaxed transition-all duration-700 ${
            isInView ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '800ms' }}
        >
          Premium cars in Nigeria with verified history, flexible payment options,
          and nationwide delivery.
        </p>

        {/* CTAs */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
          style={{ transitionDelay: '1000ms' }}
        >
          <a
            href="#inventory"
            className="bg-[#ccff00] text-[#050505] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.05em] hover:bg-[#b8e600] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(204,255,0,0.25)] transition-all duration-200"
          >
            VIEW AVAILABLE CARS
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#ccff00] text-[#ccff00] bg-transparent px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.05em] hover:bg-[rgba(204,255,0,0.1)] transition-all duration-200"
          >
            CHAT ON WHATSAPP
          </a>
        </div>
      </div>
    </section>
  );
}
