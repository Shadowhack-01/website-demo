const WHATSAPP_LINK = `https://wa.me/2349032809424?text=Hi, I'm interested in buying a car from Weststar Associates Limited.`;

export default function Footer() {
  return (
    <footer className="relative z-[2] bg-[#050505] border-t border-[#222222] pt-16 pb-6 px-6">
      <div className="max-w-[1280px] mx-auto">
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <span className="font-heading font-extrabold text-white text-lg uppercase tracking-tight">
              WESTSTAR ASSOCIATES LIMITED
            </span>
            <p className="text-sm text-[#a0a0a0] mt-3 leading-relaxed">
              Premium vehicles. Verified quality. Trusted delivery.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase text-[#666666] tracking-[0.1em] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Inventory', href: '#inventory' },
                { label: 'Financing', href: '#financing' },
                { label: 'Showroom', href: '#showroom' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#a0a0a0] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold uppercase text-[#666666] tracking-[0.1em] mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {[
                'Vehicle Sourcing',
                'Import Assistance',
                'Delivery',
                'Trade-In',
              ].map((service) => (
                <li key={service}>
                  <span className="text-sm text-[#a0a0a0]">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase text-[#666666] tracking-[0.1em] mb-4">
              Contact
            </h4>
            <p className="text-sm text-[#a0a0a0] leading-relaxed">
              Plot 47, Admiralty Way,
              <br />
              Lekki Phase 1, Lagos
            </p>
            <p className="text-sm text-white font-semibold mt-2">
              +234 903 280 9424
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 bg-[#ccff00] text-[#050505] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.05em] hover:bg-[#b8e600] transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat With Dealer
            </a>
          </div>
        </div>

        {/* SEO Keywords */}
        <div className="border-t border-[#222222] pt-4 pb-2">
          <p className="text-[11px] text-[#444444] leading-relaxed">
            Buy Luxury Cars in Nigeria | Trusted Car Dealer in Lagos | Premium
            Imported Vehicles | Verified Car Sales Lagos | Mercedes Benz Nigeria |
            Lexus Dealer Lagos | Toyota Prado For Sale | BMW X5 Nigeria | Range
            Rover Lagos | Honda Accord Nigeria | Car Financing Lagos | Vehicle
            Import Nigeria
          </p>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 border-t border-[#222222]">
          <p className="text-xs text-[#666666]">
            © 2025 Weststar Associates Limited. All rights reserved.
          </p>
          <p className="text-xs text-[#666666]">
            CAC Registered. Licensed Dealer.
          </p>
        </div>
      </div>
    </footer>
  );
}
