import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const cards = [
    {
        title: "Pioneers",
        text: "We’re dedicated to creating the industry narrative that others follow 3 years from now.",
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
        bg: "#000000",
        color: "#ffffff",
    },
    {
        title: "Disruptors",
        text: "We challenge conventions and push boundaries across digital PR and social search.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
        bg: "#B8FFE9",
        color: "#000000",
    },
    {
        title: "Leaders",
        text: "Award-winning work shaping the future of multi-channel search experiences.",
        image: "https://images.unsplash.com/photo-1521336575822-6da63fb45455",
        bg: "#ffffff",
        color: "#000000",
    },
];

export default function LegacyStacked() {
    const sectionRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            cardsRef.current.forEach((card, i) => {
                if (i === cards.length - 1) return;

                gsap.to(card, {
                    y: -window.innerHeight * 0.9,
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: () => `top+=${i * window.innerHeight} top`,
                        end: () => `top+=${(i + 1) * window.innerHeight} top`,
                        scrub: 1,
                    },
                });
            });

            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: "top top",
                end: `+=${window.innerHeight * cards.length}`,
                pin: true,
                anticipatePin: 1,
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative h-screen bg-[#f5f4f2] flex items-center justify-center"
        >
            <div className="absolute top-16  text-center ">
                <p className="font-semibold text-black ">
                    Legacy in the making
                </p>
            </div>
            <div className="relative w-[420px] h-[460px]">
                {cards.map((card, i) => (
                    <div
                        key={i}
                        ref={(el) => (cardsRef.current[i] = el)}
                        className="absolute inset-0 rounded-2xl p-10 flex flex-col items-center text-center shadow-xl"
                        style={{
                            background: card.bg,
                            color: card.color,
                            zIndex: cards.length - i,
                            transform: `rotate(${i * -3}deg)`,
                        }}
                    >
                        <img
                            src={card.image}
                            alt=""
                            className="w-28 h-28 object-cover rounded-xl mb-8"
                        />

                        <h2 className="text-5xl font-semibold mb-6">
                            {card.title}
                        </h2>

                        <p className="text-base leading-relaxed opacity-80">
                            {card.text}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}