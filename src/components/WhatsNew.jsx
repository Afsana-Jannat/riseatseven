const newsData = [
    {
        title:
            "Ryan McNamara Is Now Rise at Seven's Global Operations Director",
        author: "Carrie Rose",
        time: "2 mins",
        image:
            "https://cdn.pixabay.com/photo/2015/04/19/08/32/flower-729510_1280.jpg",
    },
    {
        title:
            "Rise at Seven Appointed by Coneys to Drive Demand and Retail Growth for them in the Chocolate Confectionery Category",
        author: "Ray Saddiq",
        time: "2 mins",
        image:
            "https://assets.thehansindia.com/h-upload/2024/12/17/1507316-abcoverimage-enhancer1.webp",
    },
    {
        title:
            "Rise at Seven Appointed by Langtins to drive demand and retail growth for Noomz",
        author: "Carrie Rose",
        time: "2 mins",
        image:
            "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
    },
];

const WhatsNew = () => {
    return (
        <section className="bg-[#f5f5f5] text-black px-6 md:px-16 py-16">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-4">
                    <h2 className="text-[40px] md:text-[80px] font-semibold tracking-tight">
                        What's New
                    </h2>

                    <img
                        src="https://images.unsplash.com/photo-1511379938547-c1f69419868d"
                        className="w-14 h-14 rounded-xl object-cover"
                        alt=""
                    />
                </div>

                <button className="bg-white px-5 py-2 rounded-full text-sm hover:bg-black hover:text-white transition">
                    Explore More Thoughts ↗
                </button>
            </div>

            {/* DIVIDER */}
            <div className="h-[1px] bg-black/10 mb-10"></div>

            {/* CARDS */}
            <div className="grid md:grid-cols-3 gap-6">
                {newsData.map((item, i) => (
                    <div key={i} className="group cursor-pointer">

                        {/* IMAGE */}
                        <div className="rounded-2xl overflow-hidden bg-white p-2">
                            <img
                                src={item.image}
                                alt=""
                                className="w-full md:h-[420px] h-[520px] object-cover rounded-xl group-hover:scale-105 transition duration-500"
                            />
                        </div>

                        {/* META */}
                        <div className="flex items-center gap-3 text-xs text-black/50 mt-3">
                            <span className="bg-black/10 px-2 py-1 rounded-full">
                                {item.author}
                            </span>
                            <span>{item.time}</span>
                        </div>

                        {/* TITLE */}
                        <h3 className="mt-3 text-lg font-medium leading-snug">
                            {item.title}
                        </h3>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default WhatsNew;