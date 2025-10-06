

import React from "react";
import CertificationCard from "./CertificationCard";

// 1. Import Swiper components and modules
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// 2. Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

const CertificationsSection = () => {
  const certifications = [
    {
      logoUrl: "https://placehold.co/100x100/007BFF/FFFFFF?text=ISO",
      title: "ISO 9001",
      description: "Gestión de Calidad",
    },
    {
      logoUrl: "https://placehold.co/100x100/007BFF/FFFFFF?text=ISO",
      title: "ISO 27001",
      description: "Seguridad de la Información",
    },
  ];

  return (
    <section className="bg-gray-100 py-6 md:py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 font-barlow ">
          <h2 className="text-4xl leading-[100%] tracking-[0.25%] font-medium text-[#0C0C0C]">
            Respaldados por la <span className="text-[#002EFF] font-bold">excelencia</span>
          </h2>
          <p className="text-[16px] mt-2 font-medium text-[#0C0C0C] tracking-[0.25%] leading-[100%] mb-8">
            Nuestras certificaciones avalan nuestro compromiso con la calidad, seguridad e innovación constante.
          </p>
        </div>

        {/* --- DESKTOP VIEW (md and up) --- */}
        <div className="hidden md:flex justify-center gap-[25px]">
          {certifications.map((cert) => (
            <CertificationCard key={cert.title} {...cert} />
          ))}
        </div>

        {/* --- MOBILE VIEW (below md) --- */}
        <div className="md:hidden">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{
              delay: 2500, // Time in ms between slides
              disableOnInteraction: false, // Autoplay will not be disabled after user interactions
            }}
            loop={true}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true }}
            className="!pb-12" // Add padding-bottom for pagination dots
          >
            {certifications.map((cert) => (
              <SwiperSlide key={cert.title}>
                {/* Flexbox to center the card within the slide */}
                <div className="flex justify-center">
                  <CertificationCard {...cert} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;