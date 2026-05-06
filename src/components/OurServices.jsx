const OurServices = () => {
    const services = [
        {
            name: "Digital PR",
            img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
        },
        {
            name: "Search & Growth Strategy",
            img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
        },
        {
            name: "Data & Insights",
            img: "https://images.unsplash.com/photo-1521336575822-6da63fb45455",
        },
        {
            name: "Organic Social & Content",
            img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
        },
        {
            name: "Content Experience",
            img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
        },
        {
            name: "Onsite SEO",
            img: "https://images.unsplash.com/photo-1521336575822-6da63fb45455",
        },
    ];

    return (
        <section className=" px-6 md:px-16 py-20">

            {/* Header */}
            <div className="flex items-center justify-between mb-12">
                <h2 className="flex items-center gap-4 text-5xl md:text-7xl font-semibold tracking-tight text-black">
                    <span>Our</span>

                    <img
                        src="https://rise-atseven.transforms.svdcdn.com/production/images/Pooky-Rechargable-Doorstop-Cordless-100-Straight-Empire-Pendant-Silk-Ikat-Shade-in-Black-and-Cream-Atlas-44-Single-chukka-Cordless-95-scaled-1-1.jpg?w=2560&h=1707&q=100&auto=format&fit=crop&dm=1750847623&s=2e6f5684a2dcbdbd148a651a17aafe47"
                        className="w-20 md:w-28 h-18 md:h-18 rounded-md object-cover"
                        alt=""
                    />

                    <span>Services</span>
                </h2>

                <button className="px-5 py-2 border rounded-full text-sm text-black">
                    View All Services →
                </button>
            </div>

            <div className="border-t border-gray-300 mb-12"></div>

            {/* Grid */}
            <div className="grid md:grid-cols-2 gap-6">
                {services.map((item, index) => (
                    <div
                        key={index}
                        className="relative group overflow-hidden rounded-full p-6 cursor-pointer"
                    >
                        {/* Background Image */}
                        <div
                            className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-100 transition duration-500"
                            style={{ backgroundImage: `url(${item.img})` }}
                        ></div>

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-white/90 group-hover:bg-black/40 transition duration-500"></div>

                        {/* Content */}
                        <div className="relative z-10">
                            <h3 className="text-3xl md:text-4xl font-medium text-black group-hover:text-white transition">
                                {item.name}
                            </h3>
                            <div className="border-b border-gray-400 mt-4 group-hover:border-white"></div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default OurServices;