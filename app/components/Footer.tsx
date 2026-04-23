const Footer = () => {
  const links = {
    Perusahaan: ["Tentang Kami", "Karir", "Berita", "Blog", "Hubungi Kami"],
    Dukungan: ["Pusat Bantuan", "Keamanan", "Kebijakan Privasi", "Syarat & Ketentuan", "FAQ"],
  };

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-screen-xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div className="md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <img src="/LogoLinkAja.png" alt="LinkAja" className="h-9" />
              <span className="text-white text-xl font-bold">LinkAja</span>
            </a>
            <p className="text-sm leading-relaxed mb-6">
              Solusi pembayaran digital Indonesia yang aman, cepat, dan terpercaya untuk semua kebutuhanmu.
            </p>
            <div className="flex gap-3">
              {[
                { label: "Instagram", src: "/Instagram_Logo.png" },
                { label: "Twitter/X", src: "/X_logo_2023_(white).svg.png" },
                { label: "YouTube", src: "/Youtube_Logo.png" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full bg-gray-700 hover:bg-brand flex items-center justify-center transition-colors"
                >
                  <img src={s.src} alt={s.label} className="w-5 h-5 object-contain" />
                </a>
              ))}
            </div>
          </div>
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-2 text-sm">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-white hover:pl-1 transition-all duration-200">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <span>© 2024 LinkAja. Hak Cipta Dilindungi.</span>
          <div className="flex items-center gap-4">
            <img src="/DownloadAppstoreLogo.png" alt="App Store" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
            <img src="/DownloadGoogleLogo.png" alt="Google Play" className="h-8 opacity-60 hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
