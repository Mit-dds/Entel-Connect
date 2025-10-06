

// import React, { useState, useEffect } from 'react';
// import SolutionCard from './SolutionCard';

// // Define the breakpoint for 'small' vs 'medium/large'.
// // Tailwind's 'md' breakpoint is usually 768px.
// const MEDIUM_BREAKPOINT = 768; 
// // The number of cards to display on small screens
// const SMALL_SCREEN_CARD_LIMIT = 3; 

// const SolutionsSection = () => {
//   const solutionsData = [
//     {
//       imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1740',
//       title: 'Smart Case IA Generativa',
//       description: 'Solución con IA que automatiza solicitudes: clasifica correos, detecta incidencias y registra en el CRM.',
//       linkUrl: '#',
//     },
//     {
//       imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1740',
//       title: 'Agentes Virtuales (VoiceAgents)',
//       description: 'Soluciones con IA que interactúan por voz para atender 24/7, automatizar procesos y mejorar la experiencia del usuario.',
//       linkUrl: '#',
//     },
//     {
//       imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1740',
//       title: 'Vertex AI',
//       description: 'Plataforma de Google Cloud que unifica todo el ciclo de vida del Machine Learning, simplificando la construcción y despliegue de modelos de IA.',
//       linkUrl: '#',
//     },
//     {
//       imageUrl: 'https://images.unsplash.com/photo-1554224155-1696413565d3?auto=format&fit=crop&q=80&w=1740',
//       title: 'RPA & Co-bots',
//       description: 'Herramienta que automatiza tareas repetitivas en el Call Center, unifica accesos y ejecuta flujos automáticos para mejorar la eficiencia.',
//       linkUrl: '#',
//     },
//     {
//       imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1740',
//       title: 'New Smart Connect',
//       description: 'Suite integral de ECC que simplifica tareas tecnológicas complejas y reúne en un solo componente herramientas versátiles para tu empresa.',
//       linkUrl: '#',
//     },
//     {
//       imageUrl: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=1674',
//       title: 'IVR Deflection a WhatsApp',
//       description: 'Permite redirigir llamadas a WhatsApp con un clic, reduciendo tiempos de espera y costos, mientras mantiene el contexto y aprovecha bots.',
//       linkUrl: '#',
//     },
//   ];

//   // 1. State to track if the screen is considered "small"
//   const [isSmallScreen, setIsSmallScreen] = useState(false);

//   // 2. Effect to check screen size and update state
//   useEffect(() => {
//     // Function to check and set screen size state
//     const checkScreenSize = () => {
//       // Check if the current window width is less than the medium breakpoint
//       setIsSmallScreen(window.innerWidth < MEDIUM_BREAKPOINT);
//     };

//     // Set initial state
//     checkScreenSize();

//     // Add event listener for window resize
//     window.addEventListener('resize', checkScreenSize);

//     // Clean up the event listener when the component unmounts
//     return () => window.removeEventListener('resize', checkScreenSize);
//   }, []); // Empty dependency array means this runs once on mount and cleanup runs on unmount

//   // 3. Conditional data slice
//   // If it's a small screen, take only the first 3 cards; otherwise, take all 6.
//   const cardsToDisplay = isSmallScreen 
//     ? solutionsData.slice(0, SMALL_SCREEN_CARD_LIMIT)
//     : solutionsData;

//   return (
//     <section className=" py-6 px-4 md:py-10 md:px-[60px]">
//       <div className="">
//         <div className="text-center ">
//           <h2 className="font-barlow font-medium text-2xl md:text-[36px] tracking-[0.25%] leading-[100%] ">
//             Transformamos la <span className="text-[#002EFF] font-bold font-barlow ">experiencia con soluciones integrales</span>
//           </h2>
//           <p className="mt-2 text-[#0C0C0C] fonr-barlow font-medium text-[16px] tracking-[0.25%] leading-[100%] ">
//             Combinamos tecnología de vanguardia, procesos optimizados y un equipo humano comprometido para ofrecer soluciones que marcan la diferencia.
//           </p>
//         </div>

//         {/* Solutions Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 md:mt-8">
//           {/* Use the conditionally sliced array */}
//           {cardsToDisplay.map((solution) => (
//             <SolutionCard key={solution.title} {...solution} />
//           ))}
//         </div>

//         {/* Action Button - Can also be conditionally displayed or changed */}
//         {isSmallScreen && (
//           // This button will only show if on a small screen
//           <div className="text-center mt-8">
//             <button className="bg-blue-600 text-white font-barlow font-semibold text-[16px] leading-6 tracking-[1.25%] py-3 px-8 rounded-full hover:bg-blue-700 transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
//               Ver todas las soluciones avanzadas
//             </button>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

// export default SolutionsSection;


import React, { useState, useEffect } from 'react';
import SolutionCard from './SolutionCard';

const MEDIUM_BREAKPOINT = 768; 
const SMALL_SCREEN_CARD_LIMIT = 3; 

const SolutionsSection = () => {
  const solutionsData = [
    {
      imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1740',
      title: 'Smart Case IA Generativa',
      description: 'Solución con IA que automatiza solicitudes: clasifica correos, detecta incidencias y registra en el CRM.',
      linkUrl: '#',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1740',
      title: 'Agentes Virtuales (VoiceAgents)',
      description: 'Soluciones con IA que interactúan por voz para atender 24/7, automatizar procesos y mejorar la experiencia del usuario.',
      linkUrl: '#',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1740',
      title: 'Vertex AI',
      description: 'Plataforma de Google Cloud que unifica todo el ciclo de vida del Machine Learning, simplificando la construcción y despliegue de modelos de IA.',
      linkUrl: '#',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1554224155-1696413565d3?auto=format&fit=crop&q=80&w=1740',
      title: 'RPA & Co-bots',
      description: 'Herramienta que automatiza tareas repetitivas en el Call Center, unifica accesos y ejecuta flujos automáticos para mejorar la eficiencia.',
      linkUrl: '#',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1740',
      title: 'New Smart Connect',
      description: 'Suite integral de ECC que simplifica tareas tecnológicas complejas y reúne en un solo componente herramientas versátiles para tu empresa.',
      linkUrl: '#',
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=1674',
      title: 'IVR Deflection a WhatsApp',
      description: 'Permite redirigir llamadas a WhatsApp con un clic, reduciendo tiempos de espera y costos, mientras mantiene el contexto y aprovecha bots.',
      linkUrl: '#',
    },
  ];

  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsSmallScreen(window.innerWidth < MEDIUM_BREAKPOINT);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const cardsToDisplay = isSmallScreen 
    ? solutionsData.slice(0, SMALL_SCREEN_CARD_LIMIT)
    : solutionsData;

  // For reusability, define the button JSX once
  const actionButton = (
    <div className="text-center mt-8 md:mb-0">
      <button className="bg-blue-600 text-white font-barlow font-semibold text-[16px] leading-6 tracking-[1.25%] py-3 px-8 rounded-full hover:bg-blue-700 transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
        Ver todas las soluciones avanzadas
      </button>
    </div>
  );

  return (
    <section className="py-6 px-4 md:py-10 md:px-[60px]">
      <div className="">
        <div className="text-center ">
          <h2 className="font-barlow font-medium text-2xl md:text-[36px] tracking-[0.25%] leading-[100%] ">
            Transformamos la <span className="text-[#002EFF] font-bold font-barlow ">experiencia con soluciones integrales</span>
          </h2>
          <p className="mt-2 text-[#0C0C0C] fonr-barlow font-medium text-[16px] tracking-[0.25%] leading-[100%] ">
            Combinamos tecnología de vanguardia, procesos optimizados y un equipo humano comprometido para ofrecer soluciones que marcan la diferencia.
          </p>
        </div>

        {/* ✅ Show button here ONLY on small screens */}
        {isSmallScreen && actionButton}

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16 mb-10 md:my-8 md:pt-0">
          {cardsToDisplay.map((solution) => (
            <SolutionCard key={solution.title} {...solution} />
          ))}
        </div>

        {/* ✅ Show button here ONLY on large screens */}
        {!isSmallScreen && actionButton}
        
      </div>
    </section>
  );
};

export default SolutionsSection;