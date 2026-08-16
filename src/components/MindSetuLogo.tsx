import React from 'react';

interface MindSetuLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

export const MindSetuLogo: React.FC<MindSetuLogoProps> = ({
  size = 'md',
  showText = true,
  className = '',
}) => {
  const sizeMap = {
    sm: { icon: 26, text: 'text-lg' },
    md: { icon: 34, text: 'text-2xl' },
    lg: { icon: 44, text: 'text-3xl' },
    xl: { icon: 64, text: 'text-4xl' },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Exact MindSetu Synapse / Bridge Biomorphic Logo Mark */}
      <svg
        width={currentSize.icon}
        height={currentSize.icon * 0.75}
        viewBox="0 0 160 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 hover:scale-105"
      >
        <defs>
          <linearGradient id="mindSetuGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#176B58" />
            <stop offset="100%" stopColor="#258E77" />
          </linearGradient>
          <linearGradient id="mindSetuGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#469B7E" />
            <stop offset="100%" stopColor="#71BFA0" />
          </linearGradient>
          <linearGradient id="mindSetuBridge" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#1E7562" />
            <stop offset="100%" stopColor="#3E9B7E" />
          </linearGradient>
        </defs>

        {/* Left Lobed Hemisphere (Organic Mind) */}
        <path
          d="M 68 60 C 68 88 48 108 26 102 C 6 96 2 72 2 54 C 2 30 18 10 42 12 C 64 14 68 36 68 60 Z"
          fill="url(#mindSetuGrad1)"
        />

        {/* Inner soothing core on left */}
        <path
          d="M 46 60 C 46 74 36 84 26 80 C 18 76 16 66 16 56 C 16 44 24 34 36 36 C 44 38 46 48 46 60 Z"
          fill="#378970"
          opacity="0.6"
        />

        {/* Synaptic Bridge Connection (Setu = Bridge in Sanskrit) */}
        <path
          d="M 40 46 C 70 46 80 40 100 40 C 120 40 134 50 134 62 C 134 74 120 84 100 84 C 80 84 70 78 40 78 Z"
          fill="url(#mindSetuBridge)"
        />

        {/* Right Crescent Open Wing (Community & Connection) */}
        <path
          d="M 92 60 C 92 36 112 16 134 22 C 154 28 158 52 158 70 C 158 94 142 114 118 112 C 96 110 92 88 92 60 Z"
          fill="url(#mindSetuGrad2)"
        />

        {/* Inner cutout on right for harmonious bridge lock */}
        <ellipse
          cx="120"
          cy="62"
          rx="15"
          ry="15"
          fill="#F8FAF9"
        />
        <ellipse
          cx="120"
          cy="62"
          rx="10"
          ry="10"
          fill="#176B58"
        />
      </svg>

      {showText && (
        <div className="flex items-baseline tracking-tight">
          <span className={`font-bold text-[#145344] ${currentSize.text} font-heading`}>
            Mind
          </span>
          <span className={`font-semibold text-[#307B65] ${currentSize.text} font-heading`}>
            Setu
          </span>
        </div>
      )}
    </div>
  );
};
