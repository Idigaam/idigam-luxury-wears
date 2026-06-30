import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    name: "Luxury Hoodies",
    price: "₦35,000",
    image: "/images/hoodie.png",
  },
  {
    id: 2,
    name: "Premium White T-Shirt",
    price: "₦18,000",
    image: "/images/tshirt.png",
  },
  {
    id: 3,
    name: "Classic Denim Jacket",
    price: "₦45,000",
    image: "/images/jacket.png",
  },
  {
    id: 4,
    name: "Luxury Sneakers",
    price: "₦60,000",
    image: "/images/sneaker.png",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="max-w-7xl mx-auto py-20 px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">
          New Arrivals
        </h2>

        <p className="text-gray-500 mt-3">
          Discover the latest pieces from Idigam Luxury Wears.
        </p>
      </div>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}