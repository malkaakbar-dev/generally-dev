export function FooterSection() {
  return (
    <footer className="relative z-10 border-t border-[#5a1fd1]/25 bg-[#050309] py-14 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex flex-col gap-2">
          <span className="brand-wordmark-shiny text-2xl">MALKA AKBAR</span>
          <span className="text-xs text-[#9a8bb8]">
            Haute Joaillerie &amp; Sculpted Evening Carry · Geneva · London · Dubai
          </span>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.18em] text-[#9a8bb8]">
          <a href="#story" className="hover:text-[#f3eeff] transition-colors whitespace-nowrap">
            Story
          </a>
          <a href="#jewellery" className="hover:text-[#f3eeff] transition-colors whitespace-nowrap">
            Jewellery
          </a>
          <a href="#carry" className="hover:text-[#f3eeff] transition-colors whitespace-nowrap">
            Carry
          </a>
          <a href="#tryon" className="hover:text-[#f3eeff] transition-colors whitespace-nowrap">
            Try-On
          </a>
          <a href="#circle" className="hover:text-[#f3eeff] transition-colors whitespace-nowrap">
            Instagram
          </a>
          <a href="#circle" className="hover:text-[#f3eeff] transition-colors whitespace-nowrap">
            Pinterest
          </a>
        </nav>

        <div className="text-xs text-[#9a8bb8] font-mono-tabular">
          © {new Date().getFullYear()} MALKA AKBAR
        </div>
      </div>
    </footer>
  );
}
