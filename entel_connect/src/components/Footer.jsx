
import React, { useState } from "react";

// --- SVG Icons for Social Media ---
const LinkedInIcon = () => (
  <svg
    className="w-6 h-6"
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const TikTokIcon = () => (
  <svg
    className="w-6 h-6"
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.05-4.86-.95-6.69-2.81-1.77-1.8-2.6-4.23-2.5-6.6.12-2.82 1.86-5.33 4.54-6.34 1.15-.43 2.36-.5 3.59-.22.21.05.42.11.62.18.01-2.7.01-5.4.01-8.1 0-1.14.93-2.07 2.07-2.07z" />
  </svg>
);

// SVG for the collapse/expand icon
const ChevronIcon = ({ isOpen }) => (
  <svg
    className={`w-5 h-5 transition-transform duration-300 ${
      isOpen ? "transform rotate-180" : ""
    }`}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M19 9l-7 7-7-7"
    ></path>
  </svg>
);

// --- Main Footer Component ---
const Footer = () => {
  // State to track the currently open column title for mobile view
  const [openColumn, setOpenColumn] = useState(null);

  const linkColumns = [
    {
      title: "Servicios Principales",
      links: [
        "Servicios Contact Center",
        "Mesas de Ayuda",
        "Soporte en Campo",
        "Venta y Cobranza",
      ],
    },
    {
      title: "Soluciones Avanzadas",
      // This is now an array of link arrays, and has a 'isWide' flag
      isWide: true,
      linkGroups: [
        // First sub-column
        [
          "Contact Center Omnicanal",
          "IVR Deflection hacia Whatsapp",
          "Smart Front & Backoffice",
          "Click to Call",
          "Work Force Manager",
          "New Smart Connect",
          "New Smart Center",
        ],
        // Second sub-column
        [
          "Smart Case",
          "RPA & Co-bots",
          "Agentes Virtuales",
          "Speech & Text Analytics",
          "Services to Sales (S2S)",
          "Vertex IA",
        ],
      ],
    },
    {
      title: "Empresa",
      links: [
        "Sobre Nosotros",
        "Nuestra Cultura",
        "Certificaciones",
        "Casos de Éxito",
        "Trabaja con Nosotros",
      ],
    },
    {
      title: "Contacto",
      links: ["Email: contacta@entel.cl", "Canal de Denuncias"],
    },
  ];

  // Handler to toggle the open state of a column
  const toggleColumn = (title) => {
    setOpenColumn(openColumn === title ? null : title);
  };

  const renderLinks = (column) => {
    // Renders the wide column (Soluciones Avanzadas)
    if (column.isWide) {
      return (
        <div className="grid sm:grid-cols-2 gap-x-8 mt-2 md:mt-0">
          {column.linkGroups.map((group, index) => (
            <ul key={index} className="space-y-1">
              {group.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-white font-normal leading-4 tracking-[0.25%] font-inter  hover:text-white hover:underline transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      );
    }
    // Renders a standard column
    return (
      <ul className="space-y-1 mt-2 md:mt-0">
        {column.links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-white font-normal leading-4 tracking-[0.25%] font-inter hover:text-white hover:underline transition-colors text-sm"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <footer className="bg-[#002EFF] text-white">
      <div className=" py-6 px-4 md:py-8 md:px-[60px]">
        {/* Top section: Logo and Social Icons */}
        <div className="flex justify-start items-center pb-6 gap-4 md:gap-6 ">
          <div className="text-3xl font-bold">e) connect</div>
          <div className="flex gap-2 md:gap-6 mt-1">
            <a
              href="#"
              className="text-white h-7 w-7 hover:text-gray-300 transition-colors"
            >
              <LinkedInIcon />
            </a>
            <a
              href="#"
              className="text-white h-7 w-7 hover:text-gray-300 transition-colors"
            >
              <TikTokIcon />
            </a>
          </div>
        </div>

        <hr className="border-t-[1px] border-white" />

        {/* Links section - modified for mobile accordion */}
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-y-4 md:gap-y-0 gap-x-8 py-4 md:py-12">
          {linkColumns.map((column) => {
            const isOpen = openColumn === column.title;
            return (
              <div
                key={column.title}
                className={`pb-3 md:pb-0 md:border-b-0 ${
                  column.isWide ? "lg:col-span-2" : ""
                }`}
              >
                {/* Column Title - Clickable on small screens */}
                <button
                  className="flex justify-between items-center text-left w-full md:pointer-events-none md:p-0"
                  onClick={() => toggleColumn(column.title)}
                  aria-expanded={isOpen}
                  aria-controls={`links-${column.title.replace(/\s/g, "-")}`}
                >
                  <h3 className="font-semibold font-barlow leading-8 text-[20px] md:text-2xl text-white mb-0 md:mb-2.5">
                    {column.title}
                  </h3>
                  {/* Chevron Icon only visible on mobile */}
                  <div className="md:hidden">
                    <ChevronIcon isOpen={isOpen} />
                  </div>
                </button>

                {/* Links Container: Accordion on mobile, always visible on desktop */}
                <div
                  id={`links-${column.title.replace(/\s/g, "-")}`}
                  className={`overflow-hidden transition-all duration-300 ease-in-out md:max-h-full ${
                    isOpen ? "max-h-96" : "max-h-0"
                  } md:h-auto`}
                >
                  {renderLinks(column)}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom section: Terms and Copyright */}
        <div className="flex flex-col sm:flex-row sm:items-center text-sm text-gray-300 font-normal leading-4 tracking-[0.25%] font-inter items-center **sm:justify-between** w-full">
          {/* The 'Términos y Condiciones' link */}
          <a href="#" className="hover:text-white hover:underline pr-4">
            Términos y Condiciones
          </a>

          {/* The 'Copyright' text */}
          <span className="md:border-l-[1px] md:border-white md:pl-4 mt-2 md:mt-0 sm:mt-0">
            Copyright 2025. Todos los derechos reservados.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;