type Product = {
  product: {
    id: number;
    name: string;
    price: string;
    image: string;
  };
};

export default function ProductCard({ product }: Product) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow hover:shadow-xl transition duration-300">

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-80 object-cover"
      />

      <div className="p-5">
        <h3 className="font-semibold text-lg">
          {product.name}
        </h3>

        <p className="text-xl font-bold mt-2">
          {product.price}
        </p>

        <button className="w-full mt-5 bg-black text-white py-3 rounded-lg hover:bg-yellow-600 transition">
          Add To Cart
        </button>
      </div>

    </div>
  );
}