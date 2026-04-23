const CtaSection = () => {
  return (
    <section>
      <div className="max-w-screen-xl px-4 pb-10 mx-auto flex items-stretch gap-4">
        <a href="#" className="hover:opacity-80 transition-opacity">
          <img
            src="/DownloadAppstoreLogo.png"
            alt="Download on the App Store"
            className="h-16"
          />
        </a>
        <a href="#" className="hover:opacity-80 transition-opacity">
          <img
            src="/DownloadGoogleLogo.png"
            alt="Get it on Google Play"
            className="h-16"
          />
        </a>
        <a
          href="#"
          className="inline-flex items-center gap-3 px-6 h-16 bg-brand text-white rounded-xl hover:bg-brand-dark transition-colors"
        >
          <img src="/User_white.png" className="h-6 mr-3 sm:h-9" />
          <div className="text-left leading-tight">
            <p className="text-xs text-red-200">Mulai sekarang</p>
            <p className="text-base font-semibold">Daftar Sekarang</p>
          </div>
        </a>
      </div>
    </section>
  );
};

export default CtaSection;
