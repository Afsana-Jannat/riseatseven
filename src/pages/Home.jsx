

import ClientLogos from "../components/ClientLogos";
import FeaturedWork from "../components/FeaturedWork";
import Hero from "../components/Hero";
import OurServices from "../components/OurServices";
import ServicesMarquee from "../components/ServicesMarquee";




const Home = () => {
    return (
        <div className=" text-white font-sans">
            <Hero />
            <ClientLogos></ClientLogos>
            <FeaturedWork></FeaturedWork>
            <OurServices></OurServices>
            <ServicesMarquee></ServicesMarquee>
        </div>
    );
};

export default Home;