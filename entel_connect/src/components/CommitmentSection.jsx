
import React from "react";
import StatCard from "./StatCard";

const CommitmentSection = () => {
    const statsData = [
        { value: '7', unit: 'Años', description: 'De mejora continua e innovación' },
        { value: '170', unit: 'Países', description: 'Atendidos en Europa a Asia de Africa a América' },
        { value: '~100', unit: 'Países', description: 'Con presencia de TP' },
        { value: '+250', unit: 'Colaboradores', description: 'Promovidos a través de convocatorias internas en 2024' },
    ];

    return (
        <section className="bg-[#F7F7F7] py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className=" text-2xl md:text-4xl mb-2 leading-[100%] tracking-[0.25%] font-barlow font-medium text-black">
                    Nuestro compromiso <span className="text-blue-600 font-barlow font-bold">se mide en resultados</span>
                </h2>
                <p className="text-[16px] mb-6 font-barlow font-medium leading-[100%] tracking-[0.25%] mx-auto text-black">
                    Nuestro compromiso también se mide en resultados que reflejan la dedicación y calidad que entregamos en cada experiencia, todos los días. Gracias a la innovación constante y el trabajo de nuestros especialistas, construimos relaciones sólidas que fortalecen la confianza y potencian el crecimiento continuo.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {statsData.map(stat => (
                        <StatCard key={stat.description} {...stat} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CommitmentSection;