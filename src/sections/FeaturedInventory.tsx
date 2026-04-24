import { useInView } from '../hooks/useInView';

interface Vehicle {
  name: string;
  year: number;
  mileage: string;
  price: string;
  image: string;
}

const VEHICLES: Vehicle[] = [
  {
    name: 'Mercedes-Benz C300',
    year: 2022,
    mileage: '24,000 KM',
    price: '₦32,000,000',
    image: '/car-mercedes-c300.jpg',
  },
  {
    name: 'Lexus RX 350',
    year: 2021,
    mileage: '31,000 KM',
    price: '₦28,500,000',
    image: '/car-lexus-rx350.jpg',
  },
  {
    name: 'Toyota Land Cruiser Prado',
    year: 2023,
    mileage: '15,000 KM',
    price: '₦45,000,000',
    image: '/car-toyota-prado.jpg',
  },
  {
    name: 'BMW X5 xDrive40i',
    year: 2022,
    mileage: '28,000 KM',
    price: '₦38,000,000',
    image: '/car-bmw-x5.jpg',
  },
  {
    name: 'Range Rover Sport',
    year: 2021,
    mileage: '35,000 KM',
    price: '₦52,000,000',
    image: '/car-range-rover.jpg',
  },
  {
    name: 'Honda Accord Touring',
    year: 2022,
    mileage: '22,000 KM',
    price: '₦18,500,000',
    image: '/car-honda-accord.jpg',
  },
];

function getWhatsAppLink(carName: string) {
  return `https://wa.me/2349032809424?text=I'm interested in the ${carName}`;
}

export default function FeaturedInventory() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section
      id="inventory"
      ref={ref}
      className="relative z-[2] bg-[#050505] py-20 md:py-[120px] px-6"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="mb-12">
          <span className="text-xs font-semibold uppercase text-[#ccff00] tracking-[0.1em]">
            CURRENT STOCK
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-white uppercase mt-3">
            AVAILABLE VEHICLES
          </h2>
          <p className="text-base text-[#a0a0a0] mt-2 max-w-lg">
            Hand-selected luxury cars, fully verified and ready for delivery.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VEHICLES.map((car, index) => (
            <div
              key={car.name}
              className={`bg-[#111111] border border-[#222222] rounded-lg overflow-hidden group hover:border-[#333333] hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.4)] transition-all duration-500 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
                willChange: 'transform, opacity',
              }}
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 flex items-center gap-1.5 bg-[rgba(5,5,5,0.7)] px-2.5 py-1 text-[10px] uppercase text-[#a0a0a0] tracking-wide">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
                  VERIFIED
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-white">{car.name}</h3>
                <p className="text-sm text-[#666666] mt-1">
                  {car.year} &bull; {car.mileage}
                </p>
                <p className="font-mono font-bold text-2xl text-[#ccff00] mt-2">
                  {car.price}
                </p>
                <a
                  href={getWhatsAppLink(car.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-4 w-full bg-[#ccff00] text-[#050505] py-3 text-center text-[13px] font-semibold uppercase tracking-[0.05em] hover:bg-[#b8e600] transition-colors duration-200"
                >
                  CHAT TO BUY
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
