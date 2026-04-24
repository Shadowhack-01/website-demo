import { useState } from 'react';
import { useInView } from '../hooks/useInView';

export default function RequestCar() {
  const { ref, isInView } = useInView(0.15);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    car: '',
    budget: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi, I'd like to request a specific car:%0A%0AName: ${formData.name}%0APhone: ${formData.phone}%0ACar: ${formData.car}%0ABudget: ${formData.budget}%0AMessage: ${formData.message}`;
    window.open(`https://wa.me/2349032809424?text=${text}`, '_blank');
  };

  return (
    <section ref={ref} className="relative z-[2] bg-[#0a0a0a] py-20 md:py-[120px] px-6">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-white uppercase">
            CAN&apos;T FIND YOUR DREAM CAR?
          </h2>
          <p className="text-base text-[#a0a0a0] mt-2">
            Tell us what you want. We&apos;ll source it directly and deliver within
            2–4 weeks.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className={`max-w-[600px] mx-auto space-y-5 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <input
            type="text"
            placeholder="Your Name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-[#1a1a1a] border border-[#222222] rounded-md px-4 py-3.5 text-white text-sm outline-none focus:border-[#333333] transition-colors placeholder:text-[#666666]"
          />
          <input
            type="tel"
            placeholder="WhatsApp Number"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full bg-[#1a1a1a] border border-[#222222] rounded-md px-4 py-3.5 text-white text-sm outline-none focus:border-[#333333] transition-colors placeholder:text-[#666666]"
          />
          <input
            type="text"
            placeholder="Desired Car (Make / Model / Year)"
            required
            value={formData.car}
            onChange={(e) => setFormData({ ...formData, car: e.target.value })}
            className="w-full bg-[#1a1a1a] border border-[#222222] rounded-md px-4 py-3.5 text-white text-sm outline-none focus:border-[#333333] transition-colors placeholder:text-[#666666]"
          />
          <input
            type="text"
            placeholder="Budget Range"
            required
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className="w-full bg-[#1a1a1a] border border-[#222222] rounded-md px-4 py-3.5 text-white text-sm outline-none focus:border-[#333333] transition-colors placeholder:text-[#666666]"
          />
          <textarea
            placeholder="Any additional details..."
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full bg-[#1a1a1a] border border-[#222222] rounded-md px-4 py-3.5 text-white text-sm outline-none focus:border-[#333333] transition-colors placeholder:text-[#666666] resize-none"
          />
          <button
            type="submit"
            className="w-full bg-[#ccff00] text-[#050505] py-3.5 text-sm font-semibold uppercase tracking-[0.05em] hover:bg-[#b8e600] transition-colors duration-200"
          >
            SUBMIT REQUEST
          </button>
          <p className="text-center text-sm text-[#666666]">
            Or{' '}
            <a
              href="https://wa.me/2349032809424?text=Hi, I want to request a specific car."
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ccff00] font-medium hover:underline"
            >
              chat directly on WhatsApp
            </a>
          </p>
        </form>
      </div>
    </section>
  );
}
