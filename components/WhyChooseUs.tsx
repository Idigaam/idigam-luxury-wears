import {
  ShieldCheck,
  Truck,
  BadgeCheck,
} from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <ShieldCheck size={40} />,
      title: "Premium Quality",
      text: "Carefully selected materials designed for luxury and comfort.",
    },
    {
      icon: <Truck size={40} />,
      title: "Fast Delivery",
      text: "Reliable nationwide delivery with secure packaging.",
    },
    {
      icon: <BadgeCheck size={40} />,
      title: "Trusted Brand",
      text: "Fashion that combines elegance, quality, and confidence.",
    },
  ];

  return (
    <section className="bg-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Why You Should Choose Idigam Luxury Wears?
        </h2>

        <p className="text-center text-gray-500 mt-3 mb-12">
          We believe luxury should be stylish, comfortable, and accessible.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 text-center"
            >
              <div className="flex justify-center text-yellow-600 mb-4">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}