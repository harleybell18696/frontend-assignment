import heroImg from "../../assets/heroimg.jpg";

const HeroSection = () => {
    return (
        <section className="w-full bg-white flex justify-center">
            {/* Figma frame */}
            <div className="w-full max-w-[1440px] min-h-screen md:h-auto  pt-20">

                {/* BIG TEXT WITH IMAGE MASK */}
                <h1
                    className="text-[14vw] md:text-[200px]
                     font-extrabold uppercase leading-none
                     bg-cover bg-center
                     text-transparent bg-clip-text"
                    style={{
                        backgroundImage: `url(${heroImg})`,
                    }}
                >
                    BrandSoul
                    <br />
                    Alchemist
                </h1>

                {/* Bottom Row */}
                <div className="mt-12 flex flex-col md:flex-row
                        items-start md:items-center
                        justify-between gap-8">

                    {/* Subtitle */}
                    <p
                        className="max-w-[588px] h-[48px] text-[#2c2c2c] uppercase font-medium"
                        style={{
                            fontFamily: "Altone",
                            fontSize: "20px",
                            lineHeight: "100%",
                            letterSpacing: "0.02em",
                        }}
                    >
                        Bringing out the soul within every brand where meaning, emotion, and identity become one.
                    </p>


                    {/* CTA Button */}
                    <button
                        className="
    flex items-center gap-4
    w-[226px] h-[68px]
    rounded-[100px] border border-[#052C27]
    pl-[32px] pr-[10px] py-[10px]
    text-white font-medium
bg-[#052C27]
    hover:bg-transparent hover:bg-[#052C27] hover:text-[#052C27]
    transition
    cursor-pointer
  "
                    >
                        LET CONNECT
                        <span
                            className="
    w-[48px] h-[48px] flex items-center justify-center
    rounded-full bg-[#2A4B47] text-2xl text-white 
    rotate-[-30deg]
  "
                        >
                            →
                        </span>

                    </button>


                </div>
            </div>
        </section>
    );
};

export default HeroSection;
