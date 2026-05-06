

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const works = [
    {
        title: "SIXT",
        year: "2023–2025",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
        color: "bg-green-400",
    },
    {
        title: "Magnet Trade - B2B",
        year: "2023–2024",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
        color: "bg-blue-400",
    },
    {
        title: "Leading E Sim brand globally",
        year: "2023–2025",
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
        color: "bg-pink-300",
    },
    {
        title: "SIXT",
        year: "2023–2025",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
        color: "bg-orange-300",
    },
    {
        title: "Magnet Trade - B2B",
        year: "2023–2024",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
        color: "bg-purple-300",
    },
    {
        title: "Leading E Sim brand globally",
        year: "2023–2025",
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
        color: "bg-yellow-300",
    },
];

export default function FeaturedWork() {
    const containerRef = useRef(null);
    const itemRefs = useRef([]);
    const imageRefs = useRef([]);
    const [activeIndex, setActiveIndex] = useState(0);

    // 🔥 TEXT SCROLL TRIGGER
    useEffect(() => {
        const scroller = containerRef.current;

        const triggers = itemRefs.current.map((el, i) =>
            ScrollTrigger.create({
                trigger: el,
                scroller: scroller,
                start: "top center",
                end: "bottom center",
                onEnter: () => setActiveIndex(i),
                onEnterBack: () => setActiveIndex(i),
            })
        );

        return () => triggers.forEach((t) => t.kill());
    }, []);

    // 🔥 IMAGE ANIMATION (FLOW STYLE)
    useEffect(() => {
        imageRefs.current.forEach((img, i) => {
            if (!img) return;

            const offset = i - activeIndex;

            gsap.to(img, {
                opacity: offset === 0 ? 1 : 0.6, // no blur feel, just slight dim
                scale: offset === 0 ? 1 : 0.92,
                y: offset * 40,
                duration: 0.4,
                ease: "power3.out",
            });
        });
    }, [activeIndex]);

    return (
        <section className="bg-[#f8f8f8] p-6">
            <div
                ref={containerRef}
                className="max-w-[1600px] mx-auto h-[85vh] overflow-y-auto no-scrollbar rounded-xl bg-black text-white"
            >
                <div className="flex">

                    {/* LEFT TEXT */}
                    <div className="w-1/2 px-10">
                        <div className="sticky top-0 z-10 bg-black pt-40 pb-6">
                            <p className="text-[12px] tracking-[0.25em] uppercase text-white/40">
                                Featured Work
                            </p>
                        </div>

                        <div className="flex flex-col py-[300px]">
                            {works.map((work, i) => (
                                <div
                                    key={i}
                                    ref={(el) => (itemRefs.current[i] = el)}
                                >
                                    <h2
                                        className={`text-[5.5rem] leading-[0.78] font-light tracking-tight transition-colors duration-300 ${activeIndex === i
                                            ? "text-white"
                                            : "text-white/20"
                                            }`}
                                    >
                                        {work.title}
                                        <span className="text-sm ml-3 text-white/40">
                                            [{work.year}]
                                        </span>
                                    </h2>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT IMAGE (FLOW LIST) */}
                    <div className="w-1/2 sticky top-0 pt-2 flex items-center justify-center overflow-hidden">

                        <div className="flex flex-col items-center justify-center gap-[2px]">

                            {/* {works.map((work, i) => (
                                <img
                                    key={i}
                                    ref={(el) => (imageRefs.current[i] = el)}
                                    src={work.image}
                                    alt=""
                                    className="w-[90%] h-[420px] object-cover rounded-xl transition-all duration-500"
                                />
                            ))} */}

                            {works.map((work, i) => (
                                <div
                                    key={i}
                                    ref={(el) => (imageRefs.current[i] = el)}
                                    className="group relative w-[90%] h-[420px] rounded-xl overflow-hidden cursor-pointer"
                                >
                                    {/* IMAGE */}
                                    <img
                                        src={work.image}
                                        alt=""
                                        className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:opacity-0"
                                    />

                                    {/* 🔥 COLOR OVERLAY */}
                                    <div
                                        className={`absolute inset-0 ${work.color} opacity-0 group-hover:opacity-100 transition-all duration-500`}
                                    />

                                    {/* TEXT */}
                                    <div className="absolute top-6 left-6 z-10">
                                        <div className="opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                            <h3 className="text-3xl font-semibold text-white">
                                                {work.title}
                                            </h3>
                                            <p className="text-sm text-white/80 mt-1">
                                                {work.year}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}

                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}