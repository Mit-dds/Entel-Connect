import React from 'react'

const StatCard = ({ value, unit, description }) => {
  return (
    <div className="bg-[#F3F5FF] rounded-xl border-[1px]  border-[#D7D7D7] shadow-md overflow-hidden">
        <div className="p-4 bg-white flex items-center justify-center ">
            <p className="text-6xl font-bold text-[#002EFF] font-barlow text-[56px] leading-[100%] tracking-[0.25%]">
                {value}
            </p>
            <span className="text-[16px] font-barlow font-medium text-[#002EFF] ml-2 leading-[100%] tracking-[0.25%] ">{unit}</span>
        </div>
        <div className="bg-[#F3F5FF] p-4 text-center">
            <p className="text-[#000000] font-barlow text-[16px] font-medium leading-[100%] tracking-[0.25%]">{description}</p>
        </div>
    </div>
  )
}

export default StatCard
