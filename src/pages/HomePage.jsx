import Hero from "../components/Hero";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import Fleet from "../components/Fleet";
import Coverage from "../components/Coverage";
import Contact from "../components/Contact";
import Map from "../components/Map";

export default function HomePage() {
    return (
        <main className="max-w-7xl mx-auto px-4 container-main">
            <section id="home"><Hero /></section>
            <section id="services"><Services /></section>
            <section id="coverage"><Coverage /></section>
            <section id="why-choose-us"><WhyChooseUs /></section>
            <section id="fleet"><Fleet /></section>
            <section id="contact"><Contact /></section>
            <Map />
        </main>
    );
}
