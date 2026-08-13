
import Header from "@/components/global/Header";
import Hero from "@/components/home/Hero";
import CompanyIntroduction from "@/components/home/CompanyIntroduction";
import ExploreSectors from "@/components/home/ExploreSectors";
import Banner from "@/components/ui/Banner";
import FeaturedSolutions from "@/components/home/FeaturedSolutions";
import News from "@/components/home/News";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import Advantages from "@/components/home/Advantages";
import Testimonials from "@/components/home/Testimonials";
import CTA from "@/components/home/CTA";
import Footer from "@/components/global/Footer";
import Reveal from "@/components/ui/Reveal";

const machineProducts = [
  { id: "machine-1", tag: "Machines", title: "Euro 50 Plus Powerhouse", desc: "Tracteur puissant de 50 HP idéal pour les petites et moyennes exploitations.", img: "/products/machines/EURO-50-Plus-Powerhouse-1.jpg", price: "9 800 €" },
  { id: "machine-2", tag: "Outillage", title: "Rotavator Fixe", desc: "Fraise rotative robuste pour la préparation et le fraisage du sol.", img: "/products/machines/bahce-tipi-sabit-rotovator-on-1170x500.png", price: "1 450 €" },
  { id: "machine-3", tag: "Outillage", title: "Herse à Disques Mahindra", desc: "Herse robuste conçue pour le broyage des mottes et l'ameublissement de la terre.", img: "/products/machines/Mahindra Channel Type Disc Harrow.png", price: "1 990 €" },
  { id: "machine-4", tag: "Outillage", title: "Charrue à Disques", desc: "Charrue à double disque conçue pour le labour profond en terrains difficiles.", img: "/products/machines/2-bottom-disc-plough-500x500.webp", price: "1 200 €" },
  { id: "machine-5", tag: "Équipement", title: "Épandeur Farm Maxx", desc: "Épandeur centrifuge pour une fertilisation uniforme de vos parcelles.", img: "/products/machines/sp_spreader_farm_maxx__72277.jpg", price: "850 €" },
  { id: "machine-6", tag: "Machines", title: "Tracteur Powertrac 75 HP", desc: "Tracteur agricole de 75 HP conçu pour les gros travaux à haut rendement.", img: "/products/machines/Tractor-de-75-Hp.png", price: "16 990 €" }
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 w-full bg-white text-[#0c2847]">
      <Header />

      <main className="flex flex-1 w-full flex-col items-center">
        <Hero />

        <Reveal className="w-full">
          <ExploreSectors />
        </Reveal>

        <Reveal className="w-full">
          <FeaturedSolutions title="Notre Matériel Agricole" products={machineProducts} />
        </Reveal>

        <Banner
          bgImage="/banner/mission-banner2.png"
          title="Nous croyons que l'innovation propulse l'avenir."
          desc="La mission d'AFRI TECHS SARLU est de fournir des solutions durables et performantes dans l'agriculture, l'énergie, et l'industrie pour contribuer au développement économique de l'Afrique."
          buttonText="Notre Mission"
        />

        <Reveal className="w-full">
          <FeaturedSolutions />
        </Reveal>

        <Banner
          bgImage="/banner/farm-banner2.png"
          title={<>Moderniser l'agriculture <br /> pour nourrir l'avenir.</>}
          desc={<>AFRI TECHS accompagne la transition agricole africaine avec des technologies de pointe : machinerie moderne, outils de précision et systèmes d'irrigation intelligents.</>}
          buttonText="Découvrir l'Agro"
        />

        <Reveal className="w-full">
          <FeaturedProjects />
        </Reveal>

        <CompanyIntroduction />

        <Reveal className="w-full">
          <News />
        </Reveal>

        <Reveal className="w-full">
          <Advantages />
        </Reveal>

        <Reveal className="w-full">
          <Testimonials />
        </Reveal>

        <CTA />
      </main>

      <Footer />
    </div>
  );
}