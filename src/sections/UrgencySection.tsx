import { useInView } from '../hooks/useInView';

const WHATSAPP_LINK = `https://wa.me/2349032809424?text=Hi, I want to reserve a car before the price changes.`;

export default function UrgencySection() {
  const { ref, isInView } = useInView(0.2);

  return (
    <section
      ref={ref}
      className="relative z-[2] bg-[#ccff00] py-14 md:py-16 px-6"
    >
      <div
        className={`max-w-[800px] mx-auto text-center transition-opacity duration-500 ${
          isInView ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-[#050505] uppercase animate-pulse-slow">
          LIMITED STOCK AVAILABLE
        </h2>
        <p className="text-base md:text-lg font-medium text-[#050505] opacity-80 max-w-[600px] mx-auto mt-4">
          Prices change based on dollar rate. Secure your vehicle today before the
          next forex adjustment.
        </p>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-8 bg-[#050505] text-[#ccff00] px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.05em] hover:bg-[#111111] transition-colors duration-200"
        >
          RESERVE NOW ON WHATSAPP
        </a>
      </div>
    </section>
  );
}
