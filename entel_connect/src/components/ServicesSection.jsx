


// import React, { useState, useEffect } from "react";
// import ServiceCard from "./ServiceCard";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

// const ServicesSection = () => {
//   const servicesData = [
//     {
//       imageUrl:
//         "https://images.unsplash.com/photo-1556740772-1a741367b93e?auto=format&fit=crop&w=1740&q=80",
//       tag: "Destacado",
//       title: "Servicios Contact Center",
//       description:
//         "Integramos IA y atención humana para brindar interacciones rápidas, seguras y personalizadas en todos los canales, con operación 24/7 y altos estándares de calidad.",
//       linkUrl: "#",
//     },
//     {
//       imageUrl:
//         "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?auto=format&fit=crop&w=1740&q=80",
//       tag: "Destacado",
//       title: "Mesas de Ayuda",
//       description:
//         "Combinamos atención humana, ITSM y automatización con IA en un modelo omnicanal 24/7, resolviendo incidentes con rapidez, trazabilidad y calidad.",
//       linkUrl: "#",
//     },
//     {
//       imageUrl:
//         "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1740&q=80",
//       tag: "Destacado",
//       title: "Soporte en Campo",
//       description:
//         "Atención técnica presencial especializada, con cobertura regional y procesos estandarizados para resolver incidentes críticos y asegurar la continuidad de tu negocio.",
//       linkUrl: "#",
//     },
//     {
//       imageUrl:
//         "https://images.unsplash.com/photo-1556740772-1a741367b93e?auto=format&fit=crop&w=1740&q=80",
//       tag: "Destacado",
//       title: "Venta y Cobranza",
//       description:
//         "Modelo integral que combina talento humano, analítica e IA para atraer clientes, aumentar conversiones y gestionar cobranzas de forma eficiente en un entorno omnicanal.",
//       linkUrl: "#",
//     },
//     {
//       imageUrl:
//         "https://images.unsplash.com/photo-1542744173-05336fcc7ad4?auto=format&fit=crop&w=1740&q=80",
//       tag: "Popular",
//       title: "Gestión de Clientes",
//       description:
//         "Brindamos soluciones CRM personalizadas que integran IA para mejorar la relación y fidelización del cliente.",
//       linkUrl: "#",
//     },
//     {
//       imageUrl:
//         "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1740&q=80",
//       tag: "Nuevo",
//       title: "Automatización de Procesos",
//       description:
//         "Optimizamos procesos mediante bots e inteligencia artificial, reduciendo costos y aumentando eficiencia.",
//       linkUrl: "#",
//     },
//   ];

//   // ✅ Detect screen size and slice data BEFORE rendering
//   const [displayData, setDisplayData] = useState([]);

//   useEffect(() => {
//     const updateCards = () => {
//       if (window.matchMedia("(max-width: 767px)").matches) {
//         // 👉 Only first 3 cards on mobile
//         setDisplayData(servicesData.slice(0, 3));
//       } else {
//         // 👉 Show all cards on larger screens
//         setDisplayData(servicesData);
//       }
//     };

//     updateCards(); // run once on mount
//     window.addEventListener("resize", updateCards);
//     return () => window.removeEventListener("resize", updateCards);
//   }, []);

//   return (
//     <section className="bg-transparent -translate-y-[131px] md:-translate-y-52 mb-[-130px] md:mb-[-210px] relative z-20">
//       <div className=" px-4 md:px-[60px] lg:px-[93px] py-10">
//         <Swiper
//           modules={[Navigation, Pagination]}
//           spaceBetween={20}
//           slidesPerView={1}
//           navigation={{
//             nextEl: ".custom-next-button",
//             prevEl: ".custom-prev-button",
//           }}
//           pagination={{ clickable: true }}
//           loop={true}
//           breakpoints={{
//             768: { slidesPerView: 2 },
//             1024: { slidesPerView: 3 },
//           }}
//           className="services-swiper !pb-12 !pt-4"
//         >
//           {displayData.map((service) => (
//             <SwiperSlide key={service.title} className="h-auto">
//               <ServiceCard {...service} />
//             </SwiperSlide>
//           ))}
//         </Swiper>

//         {/* Custom Buttons */}
//         <div className="custom-prev-button absolute top-1/2 -translate-y-1/2 left-0 z-10">
//           <button className="bg-white font-barlow font-semibold text-[16px] leading-6 tracking-[1.25%] rounded-full w-12 h-12 shadow-lg flex items-center justify-center transition-transform hover:scale-110">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-5 w-5 text-[#002EFF]"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//               strokeWidth={3}
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M15 19l-7-7 7-7"
//               />
//             </svg>
//           </button>
//         </div>

//         <div className="custom-next-button absolute top-1/2 -translate-y-1/2 right-0 z-10">
//           <button className="bg-white rounded-full w-12 h-12 shadow-lg flex items-center justify-center transition-transform hover:scale-110">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-5 w-5 text-[#002EFF]"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//               strokeWidth={3}
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M9 5l7 7-7 7"
//               />
//             </svg>
//           </button>
//         </div>

//         <div className="text-center mt-6 md:mt-16">
//           <button className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
//             Ir a soluciones principales
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ServicesSection;


import React, { useState, useEffect } from "react";
import ServiceCard from "./ServiceCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const ServicesSection = () => {
  const servicesData = [
    {
      imageUrl:
        "https://images.unsplash.com/photo-1556740772-1a741367b93e?auto=format&fit=crop&w=1740&q=80",
      tag: "Destacado",
      title: "Servicios Contact Center",
      description:
        "Integramos IA y atención humana para brindar interacciones rápidas, seguras y personalizadas en todos los canales, con operación 24/7 y altos estándares de calidad.",
      linkUrl: "#",
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?auto=format&fit=crop&w=1740&q=80",
      tag: "Destacado",
      title: "Mesas de Ayuda",
      description:
        "Combinamos atención humana, ITSM y automatización con IA en un modelo omnicanal 24/7, resolviendo incidentes con rapidez, trazabilidad y calidad.",
      linkUrl: "#",
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1740&q=80",
      tag: "Destacado",
      title: "Soporte en Campo",
      description:
        "Atención técnica presencial especializada, con cobertura regional y procesos estandarizados para resolver incidentes críticos y asegurar la continuidad de tu negocio.",
      linkUrl: "#",
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1556740772-1a741367b93e?auto=format&fit=crop&w=1740&q=80",
      tag: "Destacado",
      title: "Venta y Cobranza",
      description:
        "Modelo integral que combina talento humano, analítica e IA para atraer clientes, aumentar conversiones y gestionar cobranzas de forma eficiente en un entorno omnicanal.",
      linkUrl: "#",
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1542744173-05336fcc7ad4?auto=format&fit=crop&w=1740&q=80",
      tag: "Popular",
      title: "Gestión de Clientes",
      description:
        "Brindamos soluciones CRM personalizadas que integran IA para mejorar la relación y fidelización del cliente.",
      linkUrl: "#",
    },
    {
      imageUrl:
        "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1740&q=80",
      tag: "Nuevo",
      title: "Automatización de Procesos",
      description:
        "Optimizamos procesos mediante bots e inteligencia artificial, reduciendo costos y aumentando eficiencia.",
      linkUrl: "#",
    },
  ];

  const [displayData, setDisplayData] = useState([]);

  useEffect(() => {
    const updateCards = () => {
      if (window.matchMedia("(max-width: 767px)").matches) {
        setDisplayData(servicesData.slice(0, 3));
      } else {
        setDisplayData(servicesData);
      }
    };

    updateCards();
    window.addEventListener("resize", updateCards);
    return () => window.removeEventListener("resize", updateCards);
  }, []);

  return (
    <section className="bg-transparent -translate-y-[131px] md:-translate-y-52 mb-[-130px] md:mb-[-210px] relative z-20">
      <div className="px-4 md:px-[60px] lg:px-[93px] py-10">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          navigation={{
            nextEl: ".custom-next-button",
            prevEl: ".custom-prev-button",
          }}
          pagination={{ clickable: true }}
          loop={true}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="services-swiper !pb-12 !pt-4"
        >
          {displayData.map((service) => (
            <SwiperSlide key={service.title} className="h-auto">
              <ServiceCard {...service} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* --- Custom Buttons --- */}
        {/* ✅ Added 'hidden md:block' to hide on mobile */}
        <div className="custom-prev-button opacity-65 absolute top-1/2 -translate-y-1/2 left-0 z-10 hidden md:block">
          <button className="bg-white font-barlow font-semibold text-[16px] leading-6 tracking-[1.25%] rounded-full w-12 h-12 shadow-lg flex items-center justify-center transition-transform hover:scale-110">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-[#002EFF]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        </div>

        {/* ✅ Added 'hidden md:block' to hide on mobile */}
        <div className="custom-next-button opacity-65 absolute top-1/2 -translate-y-1/2 right-0 z-10 hidden md:block">
          <button className="bg-white rounded-full w-12 h-12 shadow-lg flex items-center justify-center transition-transform hover:scale-110">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-[#002EFF]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        <div className="text-center mt-6 md:mt-16">
          <button className="bg-blue-600 text-white font-semibold md:font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            Ir a soluciones principales
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
