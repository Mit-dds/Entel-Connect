import React from "react";

const ServiceCard = ({ imageUrl, tag, title, description, linkUrl }) => {
  return (
    // 1. h-full and flex flex-col is correct for card base
    <div className="relative cursor-pointer bg-white rounded-2xl border-[1px] border-[#D7D7D7] hover:border-[1px] hover:border-[#002EFF] transition-all ease-in-out duration-500 overflow-visible h-full flex flex-col"> 
      {/* Image and Tag Section */}
      <div className="relative">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-[200px] object-cover rounded-t-2xl"
        />
        {tag && (
          <span className="absolute font-barlow font-semibold text-sm z-10 -top-4 right-4 bg-teal-500 text-black px-3 py-1 rounded-sm">
            {tag}
          </span>
        )}
      </div>

      {/* 2. Content Area must be flex-col and flex-grow */}
      <div className="p-4 flex flex-col flex-grow">
        
        {/* 3. Title and Description Group (flex-grow keeps them together and pushes the link down) */}
        <div className="flex flex-col flex-grow text-[#0c0c0c]">
            <h3 className="text-2xl font-bold font-inter mb-2">
            {title}
            </h3>
            <p className="font-normal text-[16px] font-inter leading-6"> {/* No flex-grow here */}
                {description}
            </p>
        </div>
        
        {/* 4. Link Section (Pinned to the bottom) */}
        <a
          href={linkUrl}
          className="text-blue-600 text-[16px] underline font-barlow font-semibold self-start pt-4 mt-4 flex items-center" // ✅ Flex added here
        >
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
  );
};

export default ServiceCard;