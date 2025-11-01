import Header from "./components/Header";
import Hero from "./components/Hero";
import Nosoluation from "./components/Nosoluation";
import Testimonials from "./components/Testimonials";

export default function Home() {
    return (
        <>
            <section
                className=" w-full h-full bg-[#F6F6FF]"
                style={{
                    backgroundImage: "url('/assets/herobg.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center mt-20",
                    backgroundRepeat: "no-repeat",
                }}>

                <Header />
                <Hero />
                </section>

            <section>
                <Nosoluation />
            </section>
            <Testimonials />
        </>
    );
}
