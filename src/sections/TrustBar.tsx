import { useInView } from '../hooks/useInView';
import { Check } from 'lucide-react';

const TRUST_ITEMS = [
  'VERIFIED & ACCIDENT-FREE',
  'DIRECT IMPORT — NO MIDDLEMEN',
  'FLEXIBLE PAYMENT PLANS',
  'NATIONWIDE DELIVERY',
  'REGISTERED & TRUSTED DEALER',
];

export default function TrustBar() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section
      ref={ref}
      className="relative z-[2] bg-[#0a0a0a] py-5 border-y border-[#222222]"
    >
      <div
        className={`max-w-[1280px] mx-auto px-6 flex items-center justify-center flex-wrap gap-x-8 gap-y-3 transition-opacity duration-500 ${
          isInView ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {TRUST_ITEMS.map((item) => (
          <div key={item} className="flex items-center gap-2">
            <Check className="w-4 h-4 text-[#22c55e] flex-shrink-0" strokeWidth={3} />
            <span className="text-xs font-medium uppercase text-[#a0a0a0] tracking-wide whitespace-nowrap">
              {item}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
