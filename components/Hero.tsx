import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-black text-white min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <p className="uppercase tracking-[0.4em] text-yellow-500 text-sm">
            New Collection 2026
          </p>

          <h1 className="text-5xl lg:text-7xl font-extrabold mt-6 leading-tight">
            IDIGAM
            <br />
            LUXURY WEARS
          </h1>

          <p className="mt-6 text-lg text-gray-300 max-w-lg">
            Discover premium fashion designed for confidence, elegance,
            and timeless style. Quality clothing for every occasion.
          </p>

          <div className="mt-10 flex gap-4">
            <Link
              href="/products"
              className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-500 hover:text-white transition"
            >
              Shop Now
            </Link>

            <Link
              href="/collections"
              className="border border-white px-8 py-4 rounded-lg hover:bg-white hover:text-black transition"
            >
              Explore
            </Link>
          </div>
        </div>

        {/* Right Content */}
        <div className="hidden lg:flex justify-center">
          <img
            src="/images/hero.png"
            alt="Idigam Luxury Wears"
            className="w-[300px]"
          />
        </div>

      </div>
    </section>
  );
}