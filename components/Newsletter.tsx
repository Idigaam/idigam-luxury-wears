export default function Newsletter() {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-4xl mx-auto text-center px-6">

        <h2 className="text-4xl font-bold">
          Join Our Community
        </h2>

        <p className="mt-4 text-gray-300">
          Be the first to know about new arrivals, exclusive offers,
          and special discounts from Idigam Luxury Wears.
        </p>

        <form className="mt-10 flex flex-col md:flex-row gap-4 justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-5 py-4 rounded-lg text-black w-full md:w-96"
          />

          <button
            type="submit"
            className="bg-yellow-500 hover:bg-yellow-600 px-8 py-4 rounded-lg font-semibold transition"
          >
            Subscribe
          </button>
        </form>

      </div>
    </section>
  );
}