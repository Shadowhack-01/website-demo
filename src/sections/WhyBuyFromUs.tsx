import { useInView } from '../hooks/useInView';
import { ShieldCheck, Plane, CreditCard, Truck, BadgeCheck } from 'lucide-react';

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'VERIFIED & ACCIDENT-FREE CARS',
    description:
      'Every vehicle undergoes a 150-point inspection with full history report.',
  },
  {
    icon: Plane,
    title: 'DIRECT IMPORT — NO MIDDLEMEN',
    description:
      'We import directly from the US, UK, and UAE. No hidden brokers. No inflated prices.',
  },
  {
    icon: CreditCard,
    title: 'FLEXIBLE PAYMENT PLANS',
    description:
      'Spread your payment across 3–12 months. Zero collateral options available.',
  },
  {
    icon: Truck,
    title: 'NATIONWIDE DELIVERY',
    description:
      'From Lagos to Abuja, Port Harcourt to Kano — we deliver to your doorstep.',
  },
  {
    icon: BadgeCheck,
    title: 'REGISTERED & TRUSTED DEALER',
    description:
      'Licensed by Lagos State Ministry of Commerce. CAC registered. Fully traceable.',
  },
];

export default function WhyBuyFromUs() {
  const { ref, isInView } = useInView(0.15);

  return (
    <section
      id="why-us"
      ref={ref}
      className="relative z-[2] bg-[#0a0a0a] py-20 md:py-[120px] px-6"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-white uppercase">
            WHY CHOOSE WESTSTAR
          </h2>
          <p className="text-base text-[#a0a0a0] mt-2">
            We don&apos;t just sell cars. We deliver confidence.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Image */}
          <div
            className={`transition-all duration-[800ms] ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <img
              src="/showroom-interior.jpg"
              alt="Weststar Associates Limited Showroom Interior"
              className="w-full h-full object-cover rounded-lg min-h-[400px]"
              loading="lazy"
            />
          </div>

          {/* Right: Trust items */}
          <div className="flex flex-col gap-6">
            {TRUST_ITEMS.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-start gap-4 transition-all duration-[600ms] ${
                    isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                  }`}
                  style={{ transitionDelay: `${index * 120}ms` }}
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#ccff00]" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#666666] mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
