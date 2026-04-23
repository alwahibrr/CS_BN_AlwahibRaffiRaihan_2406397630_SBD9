const partners = [
  { src: "/Partners/Pertamina_Logo.svg.png", alt: "Pertamina" },
  { src: "/Partners/KAI_Logo.svg.png", alt: "KAI" },
  { src: "/Partners/Grab_Logo.svg.png", alt: "Grab" },
];

const PartnersSection = () => {
  return (
    <section className="bg-white py-14">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Dipercaya oleh <span className="text-brand">Mitra Terbaik</span>
          </h2>
          <p className="mt-2 text-gray-500">
            LinkAja hadir bersama ratusan mitra terpercaya untuk melayani kebutuhanmu.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-10 mb-8">
          {partners.map((p) => (
            <div
              key={p.alt}
              className="grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-300"
            >
              <img
                src={p.src}
                alt={p.alt}
                className="h-14 object-contain"
              />
            </div>
          ))}
          <div className="flex items-center gap-2 px-6 py-3 rounded-full border-2 border-dashed border-gray-300 text-gray-400 font-semibold text-sm">
            <span className="text-2xl font-extrabold text-brand">100+</span>
            Mitra Lainnya
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
