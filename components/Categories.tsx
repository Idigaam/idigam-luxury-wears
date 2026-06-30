import Link from "next/link";

const categories = [
  {
    title: "Men",
    image: "/images/catemen.png",
  },
  {
    title: "Women",
    image: "/images/catewomen.png",
  },
  {
    title: "Shoes",
    image: "/images/cateshoes.png",
  },
  {
    title: "Accessories",
    image: "/images/cateaccesories.png",
  },
];

export default function Categories() {
  return (
    <section className="max-w-7xl mx-auto py-20 px-6">

      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">
          Shop By Category
        </h2>

        <p className="text-gray-500 mt-3">
          Discover luxury collections designed for every style.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {categories.map((category) => (
          <Link
            href="/products"
            key={category.title}
            className="group"
          >
            <div className="overflow-hidden rounded-xl shadow-lg">

              <img
                src={category.image}
                alt={category.title}
                className="h-80 w-full object-cover group-hover:scale-110 transition duration-500"
              />

            </div>

            <h3 className="text-center text-xl font-semibold mt-4">
              {category.title}
            </h3>
          </Link>
        ))}

      </div>

    </section>
  );
}