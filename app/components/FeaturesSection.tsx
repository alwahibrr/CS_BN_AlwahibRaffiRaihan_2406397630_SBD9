const showcaseItems = [
  { src: "/LinkAja_showcase/Intro.jpg", alt: "LinkAja selalu ada untuk mempermudah segala transaksimu" },
  { src: "/LinkAja_showcase/Topup.jpg", alt: "Praktis isi saldo di retail hingga bank" },
  { src: "/LinkAja_showcase/BeliPulsa.jpg", alt: "Anti ribet beli pulsa & paket data" },
  { src: "/LinkAja_showcase/BebasTransfer.jpg", alt: "Bebas transfer ke bank & tarik tunai di ATM" },
  { src: "/LinkAja_showcase/BayarTagihan.jpg", alt: "Mudah bayar tagihan listrik, air, BPJS, TV kabel & internet" },
  { src: "/LinkAja_showcase/Transportasi.jpg", alt: "Transportasi aman, beli tiket KAI sampai pesan Grab & Gojek" },
  { src: "/LinkAja_showcase/BayarBBM.jpg", alt: "Rasakan kemudahan bayar BBM di MyPertamina dengan LinkAja" },
  { src: "/LinkAja_showcase/Syariah.jpg", alt: "Tersedia juga layanan LinkAja Syariah untuk transaksi yang makin berkah" },
];

const FeaturesSection = () => {
  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-screen-xl mx-auto px-4 mb-8">
        <h2 className="text-3xl font-extrabold text-gray-900">
          Semua Kebutuhan, <span className="text-brand">Satu Aplikasi</span>
        </h2>
        <p className="mt-2 text-gray-500 text-lg">
          LinkAja hadir dengan berbagai fitur lengkap untuk mempermudah kehidupan sehari-harimu.
        </p>
      </div>
      <div className="flex gap-4 overflow-x-auto px-4 pb-4 max-w-screen-xl mx-auto scroll-smooth snap-x snap-mandatory scrollbar-hide">
        {showcaseItems.map((item) => (
          <div
            key={item.src}
            className="flex-shrink-0 snap-start w-64 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <img
              src={item.src}
              alt={item.alt}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
