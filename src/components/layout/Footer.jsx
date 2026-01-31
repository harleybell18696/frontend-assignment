const Footer = () => {
  return (
    <footer className="bg-[#151515] text-white w-full flex justify-center">
      <div className="w-full h-auto min-h-[500px] md:h-[500px] px-6 md:px-10 py-10 flex flex-col justify-between gap-12 md:gap-0">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 md:gap-20">
          <div className="w-full md:max-w-[200px]">
            <p className="text-[#c9b15f] text-lg leading-relaxed">
              Maybe it's time we build something together.
            </p>
          </div>

          <div className="w-full md:w-auto grid grid-cols-2 md:grid-cols-3 gap-10 md:gap-x-20 lg:gap-x-32 text-[16px]">
            <div className="flex flex-col gap-5">
              {["About", "Work", "Services", "Contact"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="!text-white hover:text-[#c9b15f] transition-colors no-underline"
                >
                  {item}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-5">
              {["Diigiihost", "Quote your price", "Best rate websites"].map(
                (item) => (
                  <a
                    key={item}
                    href="#"
                    className="!text-white hover:text-[#c9b15f] transition-colors no-underline"
                  >
                    {item}
                  </a>
                )
              )}
            </div>

            <div className="flex flex-col gap-5 col-span-2 md:col-span-1">
              {["Instagram", "Facebook", "YouTube", "LinkedIn", "X"].map(
                (item) => (
                  <a
                    key={item}
                    href="#"
                    className="!text-white hover:text-[#c9b15f] transition-colors no-underline"
                  >
                    {item}
                  </a>
                )
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-0">
          <div className="relative group w-full md:w-auto">
            <h1 className="text-[50px] md:text-[80px] font-serif tracking-tighter leading-[0.8] uppercase bg-gradient-to-b from-[#f3e3a3] via-[#c9b15f] to-[#8a6d29] bg-clip-text text-transparent">
              Alkesh
            </h1>

            <div className="h-[3px] w-full bg-gradient-to-r from-[#7a1212] via-[#4a0a0a] to-transparent mt-2"></div>
          </div>

          <p className="text-[12px] text-white/40 md:pb-6 tracking-widest uppercase">
            copyright@2026
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
