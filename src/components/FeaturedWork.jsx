import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const works = [
    {
        title: "Leading E Sim brand globally",
        client: "JD Sports",
        year: "2025",
        image:
            "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
        color: "bg-green-400",
    },
    {
        title: "Magnet Trade - B2B",
        client: "Parkdean Resorts",
        year: "2019–2025",
        image:
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
        color: "bg-blue-400",
    },
    {
        title: "Creative Growth Campaign",
        client: "Pooky",
        year: "2025",
        image:
            "https://images.unsplash.com/photo-1521336575822-6da63fb45455",
        color: "bg-pink-200",
    },
    {
        title: "Brand Expansion Strategy",
        client: "Nike",
        year: "2024",
        image:
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
        color: "bg-orange-300",
    },
    {
        title: "Leading E Sim brand globally",
        client: "JD Sports",
        year: "2025",
        image:
            "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
        color: "bg-purple-300",
    },
];

const FeaturedWork = () => {
    const textRef = useRef(null);
    const itemRefs = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            /* ===== PARALLAX TEXT ===== */
            gsap.to(textRef.current, {
                yPercent: 20,
                ease: "none",
                scrollTrigger: {
                    trigger: textRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.2,
                },
            });

            /* ===== TEXT ITEMS ANIMATION ===== */
            itemRefs.current.forEach((el) => {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: el,
                        start: "top 80%",
                        end: "bottom 20%",
                        scrub: 1.4,
                    },
                });

                tl.fromTo(
                    el,
                    {
                        opacity: 0.3,
                        scale: 0.92,
                        filter: "blur(6px)",
                        x: -60,
                    },
                    {
                        opacity: 1,
                        scale: 1,
                        filter: "blur(0px)",
                        x: 40,
                        ease: "power3.out",
                    }
                ).to(el, {
                    opacity: 0.3,
                    scale: 0.94,
                    filter: "blur(5px)",
                    x: 0,
                    ease: "power3.out",
                });
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <section className="bg-black text-white overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 flex gap-20">

                {/* LEFT TEXT */}
                <div className="w-1/2 pt-[180px]">
                    <p className="text-[20px] tracking-[0.1em] text-white/60">
                        Featured Work
                    </p>

                    <div ref={textRef} className="flex flex-col gap-4">
                        {works.map((work, i) => (
                            <div
                                key={i}
                                ref={(el) => (itemRefs.current[i] = el)}
                            >
                                <h2 className="text-[5rem] leading-[0.95] font-light tracking-tight">
                                    {work.title}
                                </h2>

                                <p className="text-sm text-white/70 mt-3">
                                    {work.client} / {work.year}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT IMAGES */}
                <div className="w-1/2 flex py-[50px] flex-col gap-8">
                    {works.map((work, i) => (
                        <div
                            key={i}
                            className="group w-full h-[60vh] rounded-2xl overflow-hidden relative cursor-pointer"
                        >
                            {/* IMAGE */}
                            <img
                                src={work.image}
                                alt=""
                                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:opacity-0"
                            />

                            {/* FULL COLOR COVER */}
                            <div
                                className={`absolute inset-0 ${work.color} opacity-0 group-hover:opacity-100 transition-all duration-500`}
                            />

                            {/* TEXT TOP LEFT */}
                            <div className="absolute top-6 left-6 z-10">
                                <div className="opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                    <h3 className="text-4xl font-bold text-white">
                                        {work.title}
                                    </h3>
                                    <p className="text-sm text-white/80 mt-1">
                                        {work.client}
                                    </p>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default FeaturedWork;