import React from "react";

const SolutionCard = ({ imageUrl, title, description, linkUrl }) => {
  return (
    <div className="bg-white cursor-pointer hover:border-[1px] hover:border-[#002EFF] transition-all ease-in-out duration-500 flex flex-col justify-between rounded-2xl gap-0 border-[1px] border-[#D7D7D7] ">
      <div className="overflow-hidden h-[200px]">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-[200px] object-cover rounded-t-2xl "
        />
      </div>
      <div className="flex flex-col justify-between flex-1">
        <div className="p-4 text-[#0C0C0C] flex-1 font-inter leading-8 tracking-[0.25%] ">
          <h3 className="font-semibold text-2xl mb-[7px]">
            {title}
          </h3>
          <p className=" tracking-[0.5%] font-normal  text-[16px] leading-6 ">{description}</p>
        </div>
        <div className=" p-4 font-barlow font-semibold text-sm leading-6 tracking-[1.25%] ">
          <a href={linkUrl} className="text-[#002EFF] font-semibold font-barlow underline flex items-center"> {/* Added flex and items-center */}
            Ver más
            {/* Greater than icon added here */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 ml-1 text-[#002EFF]" // ml-1 for spacing, text-[#002EFF] for blue color
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2} // strokeWidth 2 for a slightly bolder look
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default SolutionCard;
