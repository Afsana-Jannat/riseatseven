import amazon from "../assets/amazon.png";
import casio from "../assets/casio.png";
import moonstar from "../assets/moonstar.png";
import randstad from "../assets/randstad.png";
import start from "../assets/start.png";

const logos = [amazon, casio, moonstar, randstad, start];

const ClientLogos = () => {
    return (
        <section className="bg-white py-12 md:py-18 overflow-hidden">
            <div className="mx-auto px-4 flex flex-col md:flex-row md:items-center gap-8 md:gap-16">

                {/* TOP / LEFT TEXT */}
                <div className=" min-w-[200px] text-left md:text-left">
                    <p className="text-black font-semibold tracking-widest text-sm">
                        The agency behind...
                    </p>
                </div>

                {/* LOGOS SECTION */}
                <div className="relative w-full overflow-hidden">

                    {/* LEFT GRADIENT */}
                    <div className="absolute left-0 top-0 w-16 md:w-22 h-full bg-gradient-to-r from-white to-transparent z-10"></div>

                    {/* RIGHT GRADIENT */}
                    <div className="absolute right-0 top-0 w-16 md:w-22 h-full bg-gradient-to-l from-white to-transparent z-10"></div>

                    {/* MARQUEE */}
                    <div className="flex w-max animate-marquee gap-12 md:gap-22 items-center">

                        {[...logos, ...logos].map((logo, index) => (
                            <img
                                key={index}
                                src={logo}
                                alt="brand"
                                className="h-5 md:h-6 w-auto object-contain opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition duration-300"
                            />
                        ))}

                    </div>
                </div>

            </div>
        </section>
    );
};

export default ClientLogos;