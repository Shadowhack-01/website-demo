import { useState, useEffect, useMemo } from 'react';
import { useInView } from '../hooks/useInView';
import { Check } from 'lucide-react';

const FINANCING_BENEFITS = [
  '3–12 MONTH INSTALLMENTS',
  'ZERO COLLATERAL OPTIONS',
  'FAST APPROVAL IN 24 HOURS',
  'NO HIDDEN CHARGES',
];

export default function LoanCalculator() {
  const { ref, isInView } = useInView(0.15);
  const [price, setPrice] = useState(32000000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(30);
  const [term, setTerm] = useState(6);
  const [rate, setRate] = useState(12);

  const result = useMemo(() => {
    const downPayment = price * (downPaymentPercent / 100);
    const loanAmount = price - downPayment;
    const monthlyRate = rate / 100 / 12;
    const monthlyPayment =
      monthlyRate === 0
        ? loanAmount / term
        : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, term)) /
          (Math.pow(1 + monthlyRate, term) - 1);
    const totalCost = downPayment + monthlyPayment * term;
    return { monthlyPayment: Math.round(monthlyPayment), totalCost: Math.round(totalCost) };
  }, [price, downPaymentPercent, term, rate]);

  // Animated counter
  const [displayMonthly, setDisplayMonthly] = useState(0);
  useEffect(() => {
    const duration = 500;
    const start = displayMonthly;
    const end = result.monthlyPayment;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayMonthly(Math.round(start + (end - start) * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result.monthlyPayment]);

  return (
    <section
      id="financing"
      ref={ref}
      className="relative z-[2] bg-[#050505] py-20 md:py-[120px] px-6"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-white uppercase">
            PAYMENT CALCULATOR
          </h2>
          <p className="text-base text-[#a0a0a0] mt-2">
            Estimate your monthly payments. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Calculator */}
          <div
            className={`bg-[#111111] border border-[#222222] rounded-xl p-8 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            {/* Vehicle Price */}
            <div className="mb-6">
              <label className="block text-xs font-medium uppercase text-[#666666] tracking-wide mb-2">
                Vehicle Price (₦)
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full bg-[#1a1a1a] border border-[#222222] rounded-md px-4 py-3 text-white text-sm outline-none focus:border-[#333333] transition-colors"
              />
            </div>

            {/* Down Payment */}
            <div className="mb-6">
              <label className="block text-xs font-medium uppercase text-[#666666] tracking-wide mb-2">
                Down Payment ({downPaymentPercent}%)
              </label>
              <input
                type="range"
                min={10}
                max={70}
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                className="w-full accent-[#ccff00]"
              />
              <div className="flex justify-between text-xs text-[#666666] mt-1">
                <span>10%</span>
                <span className="text-[#ccff00] font-mono">
                  ₦{(price * (downPaymentPercent / 100)).toLocaleString()}
                </span>
                <span>70%</span>
              </div>
            </div>

            {/* Loan Term */}
            <div className="mb-6">
              <label className="block text-xs font-medium uppercase text-[#666666] tracking-wide mb-2">
                Loan Term (months)
              </label>
              <select
                value={term}
                onChange={(e) => setTerm(Number(e.target.value))}
                className="w-full bg-[#1a1a1a] border border-[#222222] rounded-md px-4 py-3 text-white text-sm outline-none focus:border-[#333333] transition-colors"
              >
                {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => (
                  <option key={m} value={m}>
                    {m} months
                  </option>
                ))}
              </select>
            </div>

            {/* Interest Rate */}
            <div className="mb-8">
              <label className="block text-xs font-medium uppercase text-[#666666] tracking-wide mb-2">
                Interest Rate (% per year)
              </label>
              <input
                type="number"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full bg-[#1a1a1a] border border-[#222222] rounded-md px-4 py-3 text-white text-sm outline-none focus:border-[#333333] transition-colors"
              />
            </div>

            {/* Result */}
            <div className="border-t border-[#222222] pt-6">
              <p className="text-xs font-medium uppercase text-[#666666] tracking-wide">
                MONTHLY PAYMENT
              </p>
              <p className="font-mono font-bold text-3xl md:text-4xl text-[#ccff00] mt-2">
                ₦{displayMonthly.toLocaleString()}
              </p>
              <p className="text-sm text-[#a0a0a0] mt-3">
                Total cost of vehicle:{" "}
                <span className="text-white font-mono">
                  ₦{result.totalCost.toLocaleString()}
                </span>
              </p>
            </div>
          </div>

          {/* Benefits */}
          <div
            className={`flex flex-col justify-center transition-all duration-700 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="space-y-5">
              {FINANCING_BENEFITS.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#ccff00] flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-[#050505]" strokeWidth={3} />
                  </div>
                  <span className="text-base font-semibold text-white uppercase tracking-wide">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-[#111111] border border-[#222222] rounded-lg">
              <p className="text-sm text-[#a0a0a0] leading-relaxed">
                Our financing partners offer competitive rates for qualified buyers.
                Approval typically takes 24 hours. All terms are disclosed upfront —
                no surprises.
              </p>
              <a
                href={`https://wa.me/2349032809424?text=I'm interested in financing options.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 text-[#ccff00] text-sm font-semibold uppercase tracking-wide hover:underline"
              >
                APPLY FOR FINANCING →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
