import Image from "next/image";
import Button from "../ui/Button";

const newsItems = [
  {
    img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    alt: "Formation",
    date: "15 Juillet 2026",
    title: "Lancement de nos nouveaux programmes de Mentorat.",
    cta: "En savoir plus",
  },
  {
    img: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80",
    alt: "Agro-Industrie",
    date: "8 Juillet 2026",
    title: "Expansion des chaînes de valeur durables dans l'Agro-Industrie.",
    cta: "Lire le rapport",
  },
  {
    img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80",
    alt: "Énergie Solaire",
    date: "1 Juillet 2026",
    title: "AFRI TECHS déploie de nouvelles installations solaires au Sahel.",
    cta: "Découvrir",
  },
];

export default function News() {
  return (
    <section className="w-full py-16 px-6 md:px-16 lg:px-24 bg-white">
      <div className="max-w-[1440px] mx-auto text-center">
        <h2 className="text-[28px] lg:text-[34px] font-bold text-[#171717] uppercase tracking-wider relative inline-block pb-4 mb-16 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-brand">
          Actualités et Développements
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {newsItems.map((item, index) => (
            <div key={index} className="flex flex-col group cursor-pointer">
              <div className="relative h-[260px] w-full mb-5 overflow-hidden rounded-sm">
                <Image
                  src={item.img}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              {/* Date */}
              <span className="text-[12px] text-brand font-semibold uppercase tracking-widest mb-2">
                {item.date}
              </span>
              <h3 className="text-[20px] font-semibold leading-snug mb-4 text-[#171717]">
                {item.title}
              </h3>
              <div className="mt-auto">
                <Button variant="secondary" size="sm" className="flex items-center gap-2">
                  {item.cta} <span>→</span>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="mt-12 flex justify-center">
          <Button variant="primary" size="md" className="px-10">
            Voir toutes les actualités
          </Button>
        </div>
      </div>
    </section>
  );
}
