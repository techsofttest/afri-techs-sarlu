import { useEffect, useRef, useState } from "react";

interface BannerProps {
  id?: string;
  bgImage: string;
  title: React.ReactNode;
  desc: React.ReactNode;
  buttonText: string;
  buttonLink?: string;
  overlayClass?: string;
}

export default function Banner({
  id,
  bgImage,
  title,
  desc,
  buttonText,
  buttonLink = "#",
  overlayClass = "bg-gradient-to-r from-black/80 via-black/45 to-transparent"
}: BannerProps) {
  const [isVisible, setIsVisible] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (contentRef.current) {
      observer.observe(contentRef.current);
    }

    return () => {
      if (contentRef.current) {
        observer.unobserve(contentRef.current);
      }
    };
  }, []);

  return (
    <section id={id} className="w-full relative min-h-[500px] lg:h-screen lg:min-h-screen flex items-center overflow-hidden text-white">
      <div
        className="absolute inset-0 bg-scroll md:bg-fixed bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      {/* Dark Overlay to make white text highly readable */}
      <div className={`absolute inset-0 z-10 ${overlayClass}`} />
      
      <div 
        ref={contentRef}
        className={`relative w-full max-w-[1440px] mx-auto px-6 md:px-16 lg:px-24 py-16 lg:py-24 z-20 transition-all duration-[1500ms] ease-out transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="max-w-2xl md:max-w-[45%] lg:max-w-[40%] flex flex-col justify-center">
          <h2 className="text-[36px] lg:text-[42px] font-semibold leading-tight mb-6">
            {title}
          </h2>
          <p className="text-[18px] lg:text-[20px] mb-8 leading-relaxed text-gray-200">
            {desc}
          </p>
          <a
            href={buttonLink}
            className="bg-white text-[#171717] text-[16px] py-3 px-8 self-start hover:bg-brand hover:text-white transition-colors font-medium rounded-sm inline-block"
          >
            {buttonText}
          </a>
        </div>
      </div>
    </section>
  );
}
