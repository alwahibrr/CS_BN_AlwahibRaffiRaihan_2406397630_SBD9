interface PricingCardProps {
  name: string;
  price: string;
  description: string;
  features: string[];
}

const PricingCard = ({ name, price, description, features }: PricingCardProps) => (
  <div className="p-6 text-center text-gray-900 bg-white border border-gray-100 rounded-lg shadow xl:p-8 mx-auto max-w-lg">
    <h3 className="mb-4 text-2xl font-semibold">{name}</h3>
    <p className="text-gray-500 font-light">{description}</p>
    <div className="flex items-baseline justify-center my-8">
      <span className="mr-2 text-5xl font-extrabold">{price}</span>
      <span className="text-gray-500">/month</span>
    </div>
    <ul className="mb-8 text-left space-y-4">
      {features.map((feature) => (
        <li key={feature} className="flex items-center space-x-3">
          <span>{feature}</span>
        </li>
      ))}
    </ul>
    <a
      href="#"
      className="text-white bg-brand hover:bg-brand-dark font-medium rounded-lg text-sm px-5 py-2.5 text-center block"
    >
      Get started
    </a>
  </div>
);

const PRICING_PLANS: PricingCardProps[] = [
  {
    name: "Starter",
    price: "$29",
    description: "Best option for personal use & for your next project.",
    features: [
      "Individual configuration",
      "No setup, or hidden fees",
      "Team size: 1 developer",
      "Premium support: 6 months",
      "Free updates: 6 months",
    ],
  },
  {
    name: "Company",
    price: "$99",
    description: "Relevant for multiple users, extended & premium support.",
    features: [
      "Individual configuration",
      "No setup, or hidden fees",
      "Team size: 10 developers",
      "Premium support: 24 months",
      "Free updates: 24 months",
    ],
  },
  {
    name: "Enterprise",
    price: "$499",
    description: "Best for large scale uses and extended redistribution rights.",
    features: [
      "Individual configuration",
      "No setup, or hidden fees",
      "Team size: 100+ developers",
      "Premium support: 36 months",
      "Free updates: 36 months",
    ],
  },
];

const PricingSection = () => {
  return (
    <section className="bg-white">
      <div className="max-w-screen-xl px-4 py-8 mx-auto lg:px-6 lg:py-24">
        <div className="lg:grid lg:grid-cols-3 xl:gap-10">
          {PRICING_PLANS.map((plan) => (
            <PricingCard key={plan.name} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
