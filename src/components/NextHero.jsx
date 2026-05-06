const NextHero = () => {
    return (
        <section className="bg-[#f3f3f3] px-6 md:px-16 py-20">

            <div className="grid md:grid-cols-2 gap-10 items-center">

                {/* LEFT TEXT */}
                <div className="max-w-md">
                    <p className=" font-semibold md:text-base text-black leading-relaxed">
                        A global team of search-first content marketers engineering semantic relevancy & category signals for both the internet and people
                    </p>
                </div>

                {/* RIGHT CONTENT */}
                <div className="flex flex-col items-start md:items-end">

                    <div className="flex items-center gap-4">
                        <h1 className="text-[42px] md:text-[80px] leading-none font-semibold tracking-tight text-black">
                            Driving Demand <br /> & Discovery
                        </h1>

                        {/* SMALL IMAGE */}
                        <img
                            src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
                            alt=""
                            className="w-14 h-14 md:w-20 md:h-20 object-cover rounded-xl"
                        />
                    </div>

                    {/* BUTTONS */}
                    <div className="flex gap-4 mt-6">
                        <button className="bg-white text-black px-5 py-2 rounded-full text-sm flex items-center gap-2 hover:shadow-md transition">
                            Our Story ↗
                        </button>

                        <button className="text-black text-sm flex items-center gap-1">
                            Our Services ↗
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default NextHero;