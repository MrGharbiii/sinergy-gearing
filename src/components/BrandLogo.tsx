import React from 'react';

interface BrandLogoProps {
  lightMode?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ lightMode = false }) => {
  return (
    <div className="flex items-center gap-3 select-none">
      {/* 
        Minimalist, modern corporate flat-vector emblem of Sinergy Gearing.
        Features dual interlocking precision-profile gears in high contrast.
      */}
      <svg 
        className="w-10 h-10 flex-shrink-0" 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Large gear (Main drive) in Sinergy's deep corporate indigo / white */}
        <g transform="translate(42, 58)">
          <circle cx="0" cy="0" r="22" fill={lightMode ? "#2c2a74" : "#f1f5f9"} />
          <circle cx="0" cy="0" r="14" fill={lightMode ? "#ffffff" : "#090d16"} />
          
          {/* Teeth of large gear */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <rect
              key={`g1-tooth-${angle}`}
              x="-4"
              y="-28"
              width="8"
              height="8"
              rx="1.5"
              fill={lightMode ? "#2c2a74" : "#f1f5f9"}
              transform={`rotate(${angle})`}
            />
          ))}
          <circle cx="0" cy="0" r="6" fill={lightMode ? "#2c2a74" : "#f1f5f9"} />
        </g>

        {/* Small gear (Pinion) in Sinergy's bright corporate orange interlocking perfectly */}
        <g transform="translate(68, 34)">
          <circle cx="0" cy="0" r="14" fill="#f97316" />
          <circle cx="0" cy="0" r="8" fill={lightMode ? "#ffffff" : "#090d16"} />
          
          {/* Teeth of small gear */}
          {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((angle) => (
            <rect
              key={`g2-tooth-${angle}`}
              x="-2.5"
              y="-18"
              width="5"
              height="5"
              rx="1"
              fill="#f97316"
              transform={`rotate(${angle})`}
            />
          ))}
          <circle cx="0" cy="0" r="3.5" fill="#f97316" />
        </g>
      </svg>
      
      {/* Brand Typography */}
      <div className="flex flex-col">
        <div className="font-sans font-black tracking-tight text-2xl sm:text-3xl flex items-baseline leading-none">
          <span className={lightMode ? "text-[#2c2a74]" : "text-white"}>Sinergy</span>
          <span className="text-orange-500 ml-0.5 font-light">Gearing</span>
        </div>
        <span className="text-[9px] font-mono tracking-wider text-slate-400 font-semibold mt-1 block max-w-xs whitespace-nowrap">
          Nanjing Sinergy Gearing Technology Company Ltd.
        </span>
      </div>
    </div>
  );
};
