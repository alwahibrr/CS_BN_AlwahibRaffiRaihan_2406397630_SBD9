const testimonials = [
  {
    photo: "/Gorga_Generated.png",
    name: "Ph. D. Gorga Simatupang, S.T., M.T.",
    role: "CEO of Gorga Finance & Partner",
    review:
      "LinkAja sangat membantu dalam pembelian pulsa dan paket data. Sangat praktis!",
  },
  {
    photo: "/Reinathan_Generated.png",
    name: "Ph. D. Reinathan Ezkhiel K., S.T., M.T.",
    role: "Head of Reverse Enginnering at Google",
    review:
      "Bayar listrik, BPJS, sampai beli pulsa semua bisa lewat LinkAja. Praktis banget, ga perlu keluar rumah!",
  },
  {
    photo: "/Otniel_Generated.png",
    name: "Ph. D. Orniel K. Sianturi, S.T., M.T.",
    role: "Professional Volley Athlete",
    review:
      "LinkAja beneran membantu banget! Transfer ke semua bank gratis dan prosesnya cepat. Udah jadi andalan sehari-hari.",
  },
];



const TestimonialsSection = () => {
  return (
    <section className="bg-gray-50 py-14">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Apa Kata <span className="text-brand">Pengguna Kami</span>
          </h2>
          <p className="mt-2 text-gray-500">
            Jutaan orang telah mempercayakan transaksi mereka kepada LinkAja.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="relative rounded-3xl overflow-hidden aspect-[3/4] shadow-lg group"
            >
              <img
                src={t.photo}
                alt={t.name}
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <img src="/star_rating.png" alt="rating" className="h-5 mb-3" />
                <p className="text-sm leading-relaxed mb-4 text-white/90">
                  "{t.review}"
                </p>
                <div className="w-8 h-0.5 bg-brand mb-3" />
                <p className="font-bold text-base">{t.name}</p>
                <p className="text-xs text-white/60">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
