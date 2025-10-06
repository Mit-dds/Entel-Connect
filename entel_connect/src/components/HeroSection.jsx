import React from "react";
import ServicesSection from "./ServicesSection";
import videoUrl from '../assets/video/video1.mp4';

const HeroSection = () => {
  // You can pass these as props for even more reusability
  const title =
    "Contigo en todas: Innovamos y conectamos personas para transformar experiencias";
  const subtitle =
    "En Entel Connect impulsamos la conexión entre empresas y personas, integrando tecnología, procesos y un equipo humano ágil, resolutivo y comprometido. Transformamos la experiencia de los usuarios con soluciones cercanas, aportando al crecimiento de los negocios y al desarrollo profesional de nuestros equipos.";
  const backgroundImageUrl =
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto-format=fit=crop&w=1740&q=80";

  return (
    <div className="">
      <div className="relative h-[568px] flex text-white overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline // Important for iOS devices
          className="absolute z-[-1] w-full h-full object-cover"
          src={videoUrl}
        >
          Your browser does not support the video tag.
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black opacity-60"></div>

        {/* Content */}
        <div className=" z-10 text-left pt-[50px] pl-4 pr-4 md:pr-0 md:pt-[100px] md:pl-[60px] ">
          <div className="max-w-[833px] ">
            <h1 className=" text-4xl md:text-[40px] font-barlow font-medium tracking-[0.25%] mb-4 md:mb-6 animate-fade-in-down text-white leading-[100%]">
              <span className="font-bold">Contigo en todas:</span> <span>Innovamos y conectamos personas para transformar experiencias</span>
            </h1>
            <p className="font-barlow font-medium text-[18px] tracking-[0.25%] leading-[100%]">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
      <ServicesSection />
    </div>
  );
};

export default HeroSection;

