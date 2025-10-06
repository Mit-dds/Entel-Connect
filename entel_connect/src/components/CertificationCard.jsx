import React from 'react'

const CertificationCard = ({ logoUrl, title, description }) => {
return (
        <div className="relative pt-16">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-white rounded-full w-[137px] h-[137px] px-[23px] py-[32px] flex items-center justify-center border-8 border-gray-100">
                <img src={logoUrl} alt={`${title} logo`} className="h-[73px] w-[90px] object-contain" />
            </div>
            <div className="bg-white rounded-lg font-inter shadow-md text-center w-[297px] h-[165px] pt-20">
                <h3 className="text-xl leading-8 tracking-[0.25%] text-[#002EFF] font-semibold ">{title}</h3>
                <p className="text-[#0C0C0C] text-sm leading-8 font-medium tracking-[0.25%] pb-[25px] ">{description}</p>
            </div>
        </div>
    );
}

export default CertificationCard
