import React from 'react';

interface BizzyLogoProps {
  variant?: 'full' | 'icon' | 'horizontal' | 'header';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showBackground?: boolean;
}

export const BizzyLogo: React.FC<BizzyLogoProps> = ({
  variant = 'full',
  className = '',
  size = 'md',
  showBackground = false,
}) => {
  // Deep pine green color matching the uploaded logo exact hex
  const darkGreen = '#0A4320';
  const textDark = '#1A1918';
  const textSub = '#4F4A45';

  // Precision vector matching the exact shopping cart logo with speed mesh lines
  const CartSVG = (
    <svg
      viewBox="0 0 300 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full shrink-0"
    >
      {/* Handle Top Ball / Grip */}
      <circle cx="68" cy="42" r="11" fill={darkGreen} />

      {/* Main Handle Stem & Frame Outer Spine */}
      <path
        d="M 68 42 C 68 85 92 125 102 150 C 106 160 114 165 125 165 L 215 165 C 226 165 235 158 238 148 L 255 82 C 257 74 252 68 244 68 L 92 68 C 88 56 80 42 68 42 Z"
        fill={darkGreen}
      />

      {/* Speed Line Cuts / Motion Slits through the Basket Mesh */}
      <path d="M 118 78 L 246 78 L 241 92 L 123 92 Z" fill="#FDFCFB" />
      <path d="M 127 98 L 238 98 L 233 112 L 132 112 Z" fill="#FDFCFB" />
      <path d="M 136 118 L 230 118 L 225 132 L 141 132 Z" fill="#FDFCFB" />

      {/* Speed Slits extending to the left out of the cart */}
      <path d="M 88 82 L 122 82 L 118 90 L 76 90 Z" fill={darkGreen} />
      <path d="M 96 102 L 130 102 L 126 110 L 84 110 Z" fill={darkGreen} />
      <path d="M 104 122 L 138 122 L 134 130 L 92 130 Z" fill={darkGreen} />

      {/* Vertical Mesh Ribs */}
      <path d="M 152 72 L 157 142 L 165 142 L 160 72 Z" fill={darkGreen} />
      <path d="M 182 72 L 187 142 L 195 142 L 190 72 Z" fill={darkGreen} />
      <path d="M 212 72 L 215 142 L 223 142 L 220 72 Z" fill={darkGreen} />

      {/* Lower Chassis Crescent Curve */}
      <path d="M 100 152 C 135 136 205 136 235 152 C 215 164 125 164 100 152 Z" fill={darkGreen} />

      {/* Left Wheel (Hollow Ring) */}
      <circle cx="125" cy="182" r="17" stroke={darkGreen} strokeWidth="6.5" fill="none" />
      <circle cx="125" cy="182" r="4.5" fill={darkGreen} />

      {/* Right Wheel (Hollow Ring) */}
      <circle cx="205" cy="182" r="17" stroke={darkGreen} strokeWidth="6.5" fill="none" />
      <circle cx="205" cy="182" r="4.5" fill={darkGreen} />
    </svg>
  );

  if (variant === 'icon') {
    const iconSizes = {
      sm: 'w-7 h-7',
      md: 'w-10 h-10',
      lg: 'w-16 h-16',
      xl: 'w-24 h-24',
    }[size];

    return <div className={`inline-flex items-center justify-center ${iconSizes} ${className}`}>{CartSVG}</div>;
  }

  // Header compact variant (smaller size for the logged-in app bar)
  if (variant === 'header') {
    return (
      <div className={`inline-flex items-center gap-2 ${className}`}>
        <div className="w-8 h-7 shrink-0">{CartSVG}</div>
        <div className="flex flex-col text-left justify-center select-none">
          <span
            className="font-black text-sm tracking-[0.18em] leading-none uppercase"
            style={{ color: textDark }}
          >
            BIZZY
          </span>
          <span
            className="font-extrabold text-[7px] tracking-[0.22em] uppercase mt-0.5"
            style={{ color: textSub }}
          >
            YOUR SALES PARTNER
          </span>
        </div>
      </div>
    );
  }

  // Horizontal variant
  if (variant === 'horizontal') {
    return (
      <div className={`inline-flex items-center gap-3 ${className}`}>
        <div className="w-10 h-9 shrink-0">{CartSVG}</div>
        <div className="flex flex-col text-left justify-center select-none">
          <span
            className="font-black text-lg tracking-[0.18em] leading-none uppercase"
            style={{ color: textDark }}
          >
            BIZZY
          </span>
          <span
            className="font-extrabold text-[8.5px] tracking-[0.25em] uppercase mt-0.5"
            style={{ color: textSub }}
          >
            YOUR SALES PARTNER
          </span>
        </div>
      </div>
    );
  }

  // Full stacked logo variant (Exact match to the user's uploaded logo composition)
  const stackScale = {
    sm: { container: 'w-32', title: 'text-base tracking-[0.16em]', subtitle: 'text-[8px] tracking-[0.24em]' },
    md: { container: 'w-44', title: 'text-2xl tracking-[0.18em]', subtitle: 'text-[10px] tracking-[0.28em]' },
    lg: { container: 'w-60', title: 'text-3xl tracking-[0.20em]', subtitle: 'text-[12px] tracking-[0.30em]' },
    xl: { container: 'w-80', title: 'text-5xl tracking-[0.22em]', subtitle: 'text-[15px] tracking-[0.32em]' },
  }[size];

  return (
    <div
      className={`flex flex-col items-center text-center ${stackScale.container} ${
        showBackground ? 'bg-[#ECEBEB] p-5 rounded-2xl border border-[#E0DEDD] shadow-sm' : ''
      } ${className}`}
    >
      <div className="w-full aspect-[16/11] p-1">{CartSVG}</div>
      <div
        className={`font-black uppercase ${stackScale.title} mt-2 select-none`}
        style={{ color: textDark }}
      >
        BIZZY
      </div>
      <div
        className={`font-extrabold uppercase ${stackScale.subtitle} mt-0.5 select-none`}
        style={{ color: textSub }}
      >
        YOUR SALES PARTNER
      </div>
    </div>
  );
};
