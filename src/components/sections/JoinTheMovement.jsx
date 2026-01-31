import profileImg from "../../assets/bharat.jpg";

const JoinTheMovement = () => {
  return (
    <section className="w-full bg-[#052C27] py-24">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-16">
          <div className="flex justify-center md:justify-start">
            <div className="rounded-[8px] overflow-hidden border border-[1px]">
              <img
                src={profileImg}
                alt="Founder"
                className="w-[400px] h-[532px] object-cover opacity-100"
              />
            </div>
          </div>

          <div className="text-white flex-1">
            <p
              className="text-[18px] text-white/70 mb-4 text-white/80 mb-10 leading-[1] tracking-[0.02em]"
            >
              Building for Bharat
            </p>

            <h2
              className="uppercase mb-6 text-[40px] md:text-[81px] font-medium leading-[1] opacity-100 letter-spacing-[0]"
            >
              Join the Movement
            </h2>

            <p
              className="text-white/80 max-w-xl mb-10 text-[18px] font-medium leading-[1] tracking-[0.02em]"
            >
              A movement to empower founders, creators, and dreamers from Tier 2
              & 3 India. Building community, mindset, and digital tools to help
              them stay in the game.
            </p>

            <div className="space-y-4 max-w-xl">
              <p
                className="text-white font-medium text-[24px] leading-[1] tracking-[0] opacity-100"
                style={{
                  width: "156px",
                  height: "29px",
                  top: "463px",
                  left: "559px",
                }}
              >
                Register Now
              </p>

              <div className="w-full flex flex-col md:flex-row gap-y-[10px] md:gap-x-[10px] opacity-100 p-[4px] ">
                <input
                  type="text"
                  placeholder="Name"
                  className="w-[50%] h-[51px] px-[16px] py-[16px] rounded-[8px] text-black bg-white border border-[#d6c88c] rounded-[8px]"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-[50%] h-[51px] px-[16px] py-[16px] rounded-[8px] text-black bg-white border border-[#d6c88c] rounded-[8px]"
                />
              </div>

              <button
                className="w-full h-[52px] rounded-md
                                bg-[#151515] border border-[#d6c88c]
                                text-white uppercase tracking-wide
                                hover:bg-[#151515] transition cursor-pointer"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinTheMovement;
