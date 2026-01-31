import logo from "../../assets/logo.png";
const Navbar = () => {
  return (
    <header className="w-full flex justify-center pt-[22px] ">
      <nav
        className="w-full max-w-[1392px] h-[67px]
                   flex items-center justify-between
                   bg-[#052C27]
                   rounded-full
                   pl-[32px] pr-[50px] py-[10px]"
      >
        <img
          src={logo}
          alt="Alkesh Logo"
          className="h-[28px] w-[123px] object-contain"
        />

        <ul
          className="hidden md:flex gap-8 text-white/80"
          style={{
            fontFamily: "Altone",
            fontSize: "16px",
            fontWeight: 500,
            lineHeight: "100%",
            letterSpacing: "0%",
          }}
        >
          <li className="relative cursor-pointer text-white">
            Brand Soul
            <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-[#d6c88c]" />
          </li>

          <li className="hover:text-white transition cursor-pointer">
            Building For Bharat
          </li>
          <li className="hover:text-white transition cursor-pointer">
            Learn with AG
          </li>
        </ul>

        <button
          className="
    w-[158px] h-[47px]
    flex items-center justify-center gap-[10px]
    rounded-full
    border border-[#052C27]
    bg-white text-[#052C27]
    px-[24px] py-[14px]
    text-sm font-medium
    hover:bg-[#052C27] hover:text-white
    transition
   cursor-pointer
  "
        >
          Work With Me
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
