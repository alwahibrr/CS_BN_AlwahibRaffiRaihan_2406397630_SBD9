const HeroSection = () => {
  return (
    <section>
      <div className="max-w-screen-xl flex items-center justify-between gap-12 mx-auto pt-28 px-4 pb-8">
        <div className="place-self-center">
          <h1 className="text-4xl font-extrabold mb-4 xl:text-6xl">
            #Semua<span className="text-brand">Bisa</span>
          </h1>
          <p className="text-gray-500 font-light md:text-lg lg:text-xl">
            LinkAja adalah solusi pembayaran digital yang mempermudah transaksi sehari-hari.
            Mulai dari transfer uang, bayar tagihan, hingga belanja online, semua bisa dilakukan dengan cepat dan aman.
          </p>
        </div>
        <div className="flex-shrink-0">
          <img src="./LinkAjaHero.png" className="w-full max-w-lg h-auto" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
