import { SVGProps, useId } from 'react';
import { motion } from 'framer-motion';

// Fire Heart Icon - Passion & Desire
export function FireHeartIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `fireHeartGrad-${id}`;
  const glowId = `fireGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
        <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      {/* Heart shape with fire gradient */}
      <path
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        fill={`url(#${gradId})`}
        filter={`url(#${glowId})`}
      />
      {/* Flame wisps */}
      <path d="M12 7 Q11.5 5, 12 3.5" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.9" />
      <path d="M10 9 Q9.5 7.5, 10 6" stroke="#f97316" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M14 9 Q14.5 7.5, 14 6" stroke="#f97316" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.7" />
      {/* Inner fire glow */}
      <ellipse cx="12" cy="11" rx="3" ry="4" fill="#fbbf24" opacity="0.2" />
    </svg>
  );
}

// Fringe Cowgirl Jacket Icon - Western Style
export function FringeJacketIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `leatherGrad-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="50%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
      </defs>
      {/* Jacket body */}
      <path d="M7 5 L7 18 L11 18 L11 5 Z" fill={`url(#${gradId})`} opacity="0.9" />
      <path d="M13 5 L13 18 L17 18 L17 5 Z" fill={`url(#${gradId})`} opacity="0.9" />
      {/* Collar/shoulders */}
      <path d="M7 5 L5 7 L5 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M17 5 L19 7 L19 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Left fringe strands */}
      <path d="M7 8 L4 10" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      <path d="M7 9.5 L4 11.5" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      <path d="M7 11 L4 13" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      <path d="M7 12.5 L4 14.5" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      <path d="M7 14 L4 16" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      {/* Right fringe strands */}
      <path d="M17 8 L20 10" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      <path d="M17 9.5 L20 11.5" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      <path d="M17 11 L20 13" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      <path d="M17 12.5 L20 14.5" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      <path d="M17 14 L20 16" stroke="#d97706" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      {/* Center seam with decorative stitching */}
      <circle cx="12" cy="7" r="0.5" fill="#fbbf24" />
      <circle cx="12" cy="10" r="0.5" fill="#fbbf24" />
      <circle cx="12" cy="13" r="0.5" fill="#fbbf24" />
      <circle cx="12" cy="16" r="0.5" fill="#fbbf24" />
    </svg>
  );
}

// Pole Dancer Silhouette Icon - Strength & Confidence
export function PoleDancerIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `silhouetteGrad-${id}`;
  const glowId = `silhouetteGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#be123c" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="0.8" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      {/* Pole */}
      <line x1="15" y1="2" x2="15" y2="22" stroke="#94a3b8" strokeWidth="1.5" opacity="0.6" />
      {/* Dancer silhouette - confident pose */}
      <circle cx="10" cy="5" r="1.5" fill={`url(#${gradId})`} filter={`url(#${glowId})`} />
      {/* Body arched back */}
      <path 
        d="M10 6.5 Q9 8, 9 10 L9 13" 
        stroke={`url(#${gradId})`}
        strokeWidth="2" 
        strokeLinecap="round"
        filter={`url(#${glowId})`}
      />
      {/* Extended leg */}
      <path d="M9 13 L7 17 L6 19" stroke={`url(#${gradId})`} strokeWidth="1.8" strokeLinecap="round" filter={`url(#${glowId})`} />
      {/* Bent leg hooked on pole */}
      <path d="M9 13 L12 14 L15 13" stroke={`url(#${gradId})`} strokeWidth="1.8" strokeLinecap="round" filter={`url(#${glowId})`} />
      {/* Arms - one reaching up */}
      <path d="M9 10 L11 8 L14 6" stroke={`url(#${gradId})`} strokeWidth="1.5" strokeLinecap="round" filter={`url(#${glowId})`} />
      {/* Other arm on pole */}
      <path d="M9 9 L13 9" stroke={`url(#${gradId})`} strokeWidth="1.5" strokeLinecap="round" filter={`url(#${glowId})`} />
      {/* Hair flowing */}
      <path d="M10 5 Q8 4, 7 5 Q6 6, 7 7" stroke={`url(#${gradId})`} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.8" />
    </svg>
  );
}

// Glowing Spurs Icon - Attitude & Edge
export function GlowingSpurIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `spurGlow-${id}`;
  const glowId = `metalGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <radialGradient id={gradId}>
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </radialGradient>
        <filter id={glowId} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="1.2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      {/* Spur wheel - rowel */}
      <circle cx="12" cy="12" r="5" stroke={`url(#${gradId})`} strokeWidth="2" fill="none" filter={`url(#${glowId})`} />
      {/* Rowel points/spikes */}
      <line x1="12" y1="7" x2="12" y2="8.5" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="12" y1="15.5" x2="12" y2="17" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="7" y1="12" x2="8.5" y2="12" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="15.5" y1="12" x2="17" y2="12" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="9" y1="9" x2="10" y2="10" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="14" y1="14" x2="15" y2="15" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="9" y1="15" x2="10" y2="14" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="14" y1="10" x2="15" y2="9" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      {/* Center hub */}
      <circle cx="12" cy="12" r="2.5" fill={`url(#${gradId})`} filter={`url(#${glowId})`} />
      <circle cx="12" cy="12" r="1.2" fill="#451a03" />
      {/* Spur arm/shank */}
      <path d="M12 17 L12 20 Q12 21, 11 21 L13 21 Q12 21, 12 20 Z" fill={`url(#${gradId})`} filter={`url(#${glowId})`} />
      {/* Boot strap connector */}
      <rect x="10.5" y="19" width="3" height="1.5" rx="0.5" fill="#d97706" opacity="0.8" />
      {/* Glow rings */}
      <circle cx="12" cy="12" r="6.5" stroke="#fbbf24" strokeWidth="0.5" fill="none" opacity="0.3" />
      <circle cx="12" cy="12" r="7.5" stroke="#f59e0b" strokeWidth="0.3" fill="none" opacity="0.2" />
    </svg>
  );
}

// Lasso Loop Icon - Motion & Wild Spirit
export function LassoIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `ropeGrad-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d4a574" />
          <stop offset="50%" stopColor="#b8956a" />
          <stop offset="100%" stopColor="#8b7355" />
        </linearGradient>
      </defs>
      {/* Main lasso loop */}
      <ellipse 
        cx="12" 
        cy="9" 
        rx="7" 
        ry="5" 
        stroke={`url(#${gradId})`}
        strokeWidth="2.5" 
        fill="none"
        strokeLinecap="round"
      />
      {/* Rope texture on loop */}
      <ellipse cx="12" cy="9" rx="7" ry="5" stroke="#f5deb3" strokeWidth="0.8" fill="none" opacity="0.5" strokeDasharray="2 3" />
      {/* Rope tail - flowing */}
      <path 
        d="M18 10 Q20 12, 19.5 15 Q19 18, 17 20 Q15 21.5, 13 21" 
        stroke={`url(#${gradId})`}
        strokeWidth="2.5" 
        strokeLinecap="round"
        fill="none"
      />
      {/* Rope texture on tail */}
      <path d="M18 10 Q20 12, 19.5 15 Q19 18, 17 20 Q15 21.5, 13 21" stroke="#f5deb3" strokeWidth="0.8" fill="none" strokeDasharray="1.5 2" opacity="0.4" />
      {/* Knot detail */}
      <circle cx="18" cy="10" r="1.5" fill="#8b7355" />
      <circle cx="18" cy="10" r="0.8" fill="#d4a574" />
      {/* Movement lines */}
      <path d="M6 8 Q4 9, 5 11" stroke={`url(#${gradId})`} strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6" />
      <path d="M8 6 Q6 6.5, 6.5 8" stroke={`url(#${gradId})`} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.4" />
    </svg>
  );
}

// Playing Card Suits Icon - Wild Charm & Gambling Spirit
export function PlayingCardIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `cardGrad-${id}`;
  const glowId = `cardGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="50%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="0.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      {/* Card background */}
      <rect x="5" y="2" width="14" height="20" rx="2" fill={`url(#${gradId})`} filter={`url(#${glowId})`} opacity="0.9" />
      <rect x="5" y="2" width="14" height="20" rx="2" stroke="#d97706" strokeWidth="1.5" fill="none" />
      {/* Ace of Spades - top left */}
      <text x="7" y="6" fontSize="3" fill="#1f2937" fontWeight="bold">A</text>
      {/* Spade suit - center */}
      <path 
        d="M12 8 L10 11 Q10 12, 11 12 L11 13 L13 13 L13 12 Q14 12, 14 11 L12 8 Z" 
        fill="#1f2937"
      />
      {/* Heart suit - bottom right quadrant */}
      <path 
        d="M14 15 Q13.5 14.5, 13 15 Q12.5 15.5, 13 16.5 Q13.5 17, 14 16.5 Q14.5 15.5, 14 15 Z"
        fill="#dc2626"
      />
      {/* Diamond suit - small accent */}
      <path d="M16 11 L16.5 12 L16 13 L15.5 12 Z" fill="#dc2626" />
      {/* Gold corner decoration */}
      <circle cx="7.5" cy="4" r="0.8" fill="#f59e0b" />
      <circle cx="16.5" cy="20" r="0.8" fill="#f59e0b" />
      {/* Decorative pattern */}
      <line x1="6" y1="9" x2="18" y2="9" stroke="#d97706" strokeWidth="0.3" opacity="0.3" />
      <line x1="6" y1="15" x2="18" y2="15" stroke="#d97706" strokeWidth="0.3" opacity="0.3" />
    </svg>
  );
}

// Crystal Cowgirl Boot Icon - Luxury & Glamour
export function CowboyBootIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const bootGradId = `bootGrad-${id}`;
  const crystalGradId = `crystalGrad-${id}`;
  const glowId = `bootGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={bootGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="50%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <radialGradient id={crystalGradId}>
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="50%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#fbbf24" />
        </radialGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="0.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      {/* Boot shaft */}
      <path 
        d="M8 3 L8 13 Q8 14.5, 9 15.5 L9 18 Q9 19.5, 10.5 20 L15.5 20 Q17 19.5, 17 18 L17 15.5 Q18 14.5, 18 13 L18 3 Z" 
        fill={`url(#${bootGradId})`}
        stroke="#5d3a1a"
        strokeWidth="1.5"
        filter={`url(#${glowId})`}
      />
      {/* Boot toe/sole */}
      <path 
        d="M9 18 Q8 18.5, 7 19.5 Q6.5 20.5, 7 21 L17.5 21 Q18 20.5, 17.5 19.5 Q17 18.5, 16 18" 
        fill="#3f2710"
        stroke="#5d3a1a"
        strokeWidth="1"
      />
      {/* Decorative western stitching */}
      <path d="M10 5 Q13 6, 16 5" stroke="#d97706" strokeWidth="0.8" fill="none" strokeDasharray="1 1" />
      <path d="M10 8 Q13 9, 16 8" stroke="#d97706" strokeWidth="0.8" fill="none" strokeDasharray="1 1" />
      <path d="M10 11 Q13 12, 16 11" stroke="#d97706" strokeWidth="0.8" fill="none" strokeDasharray="1 1" />
      {/* Crystal/rhinestone embellishments */}
      <circle cx="10" cy="6" r="0.8" fill={`url(#${crystalGradId})`} filter={`url(#${glowId})`} />
      <circle cx="13" cy="7" r="1" fill={`url(#${crystalGradId})`} filter={`url(#${glowId})`} />
      <circle cx="16" cy="6" r="0.8" fill={`url(#${crystalGradId})`} filter={`url(#${glowId})`} />
      <circle cx="11.5" cy="9.5" r="0.7" fill={`url(#${crystalGradId})`} filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="14.5" cy="9.5" r="0.7" fill={`url(#${crystalGradId})`} filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="13" cy="12" r="0.9" fill={`url(#${crystalGradId})`} filter={`url(#${glowId})`} />
      {/* Sparkle effects */}
      <path d="M10 6 L10.3 5.7 M10 6 L9.7 5.7" stroke="#fef3c7" strokeWidth="0.5" strokeLinecap="round" opacity="0.8" />
      <path d="M13 7 L13.4 6.6 M13 7 L12.6 6.6" stroke="#fef3c7" strokeWidth="0.6" strokeLinecap="round" opacity="0.9" />
      <path d="M16 6 L16.3 5.7 M16 6 L15.7 5.7" stroke="#fef3c7" strokeWidth="0.5" strokeLinecap="round" opacity="0.8" />
      {/* Boot heel */}
      <rect x="14" y="19.5" width="3" height="1.5" rx="0.3" fill="#3f2710" />
    </svg>
  );
}

// Legacy Icons kept for compatibility
export function SpurIcon(props: SVGProps<SVGSVGElement>) {
  return <GlowingSpurIcon {...props} />;
}

// Cowgirl Hat Icon - Outlaw Luxe
export function CowgirlHatIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `hatGrad-${id}`;
  const glowId = `hatGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#92400e" />
          <stop offset="50%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="0.8" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      {/* Hat brim */}
      <ellipse 
        cx="12" 
        cy="16" 
        rx="10" 
        ry="3" 
        fill={`url(#${gradId})`}
        stroke="#d97706" 
        strokeWidth="1"
        filter={`url(#${glowId})`}
      />
      {/* Hat crown */}
      <path 
        d="M7 16 Q7 8, 12 6 Q17 8, 17 16 Z" 
        fill={`url(#${gradId})`}
        stroke="#d97706"
        strokeWidth="1"
        filter={`url(#${glowId})`}
      />
      {/* Hat crease/pinch at top */}
      <path d="M10 9 Q12 7, 14 9" stroke="#d97706" strokeWidth="1.2" fill="none" opacity="0.8" />
      {/* Western hat band with decorative element */}
      <ellipse cx="12" cy="15.5" rx="5" ry="0.8" fill="#d97706" opacity="0.9" />
      {/* Hat band buckle/ornament */}
      <circle cx="12" cy="15.5" r="1" fill="#fbbf24" filter={`url(#${glowId})`} />
      <circle cx="12" cy="15.5" r="0.5" fill="#451a03" />
      {/* Subtle shine on brim */}
      <ellipse cx="12" cy="15" rx="8" ry="1" fill="#d97706" opacity="0.3" />
      {/* Glow sparkles on buckle */}
      <path d="M12 14.5 L12.3 14.2 M12 14.5 L11.7 14.2" stroke="#fde68a" strokeWidth="0.5" strokeLinecap="round" opacity="0.8" />
      <path d="M13 15.5 L13.3 15.2" stroke="#fde68a" strokeWidth="0.4" strokeLinecap="round" opacity="0.6" />
      <path d="M11 15.5 L10.7 15.2" stroke="#fde68a" strokeWidth="0.4" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

// Keep old name for backward compatibility
export function GlowCrownIcon(props: SVGProps<SVGSVGElement>) {
  return <CowgirlHatIcon {...props} />;
}

export function StageLightIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `lightGrad-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <radialGradient id={gradId}>
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="50%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      {/* Light fixture */}
      <circle cx="12" cy="5" r="2.5" fill="#d97706" stroke="#f59e0b" strokeWidth="1.5" />
      <path d="M10 5 L8 3 M14 5 L16 3" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
      {/* Light beam */}
      <path d="M9 7.5 L5 20" stroke="#fde68a" strokeWidth="2" opacity="0.4" />
      <path d="M12 7.5 L12 20" stroke="#fef3c7" strokeWidth="2.5" opacity="0.5" />
      <path d="M15 7.5 L19 20" stroke="#fde68a" strokeWidth="2" opacity="0.4" />
      {/* Glow pool */}
      <ellipse cx="12" cy="20" rx="8" ry="2" fill={`url(#${gradId})`} opacity="0.6" />
      {/* Stage floor */}
      <line x1="3" y1="20" x2="21" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function MicrophoneIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `micGrad-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="50%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>
      {/* Mic body */}
      <rect x="9" y="3" width="6" height="10" rx="3" fill={`url(#${gradId})`} stroke="#475569" strokeWidth="1" />
      {/* Mic grille lines */}
      <line x1="10" y1="5" x2="14" y2="5" stroke="#334155" strokeWidth="0.5" opacity="0.6" />
      <line x1="10" y1="7" x2="14" y2="7" stroke="#334155" strokeWidth="0.5" opacity="0.6" />
      <line x1="10" y1="9" x2="14" y2="9" stroke="#334155" strokeWidth="0.5" opacity="0.6" />
      <line x1="10" y1="11" x2="14" y2="11" stroke="#334155" strokeWidth="0.5" opacity="0.6" />
      {/* Mic stand */}
      <path d="M12 13 L12 19" stroke="#64748b" strokeWidth="2" />
      <line x1="8" y1="19" x2="16" y2="19" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
      {/* Sound waves */}
      <path d="M6 9 Q5 9, 5 10" stroke="#f59e0b" strokeWidth="1.2" fill="none" opacity="0.6" />
      <path d="M18 9 Q19 9, 19 10" stroke="#f59e0b" strokeWidth="1.2" fill="none" opacity="0.6" />
      <path d="M4 8 Q3 8.5, 3 10" stroke="#fbbf24" strokeWidth="1" fill="none" opacity="0.4" />
      <path d="M20 8 Q21 8.5, 21 10" stroke="#fbbf24" strokeWidth="1" fill="none" opacity="0.4" />
    </svg>
  );
}

export function PoleIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `poleGrad-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="50%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
      </defs>
      {/* Main pole */}
      <rect x="11" y="2" width="2" height="20" fill={`url(#${gradId})`} stroke="#94a3b8" strokeWidth="0.5" />
      {/* Pole highlights */}
      <line x1="11.5" y1="3" x2="11.5" y2="21" stroke="#f1f5f9" strokeWidth="0.5" opacity="0.7" />
      {/* Base plate */}
      <ellipse cx="12" cy="22" rx="5" ry="1.5" fill="#64748b" stroke="#475569" strokeWidth="1" />
      {/* Top mount */}
      <circle cx="12" cy="2.5" r="1.5" fill="#94a3b8" stroke="#64748b" strokeWidth="1" />
      {/* Grip sections */}
      <rect x="10.5" y="8" width="3" height="0.5" rx="0.2" fill="#475569" opacity="0.3" />
      <rect x="10.5" y="12" width="3" height="0.5" rx="0.2" fill="#475569" opacity="0.3" />
      <rect x="10.5" y="16" width="3" height="0.5" rx="0.2" fill="#475569" opacity="0.3" />
    </svg>
  );
}

// Spur Flame Icon - Performance & Fire
export function SpurFlameIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `spurFlameGrad-${id}`;
  const glowId = `spurFlameGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="1.2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      {/* Spur wheel center */}
      <circle cx="12" cy="12" r="4" fill={`url(#${gradId})`} filter={`url(#${glowId})`} />
      <circle cx="12" cy="12" r="2.5" fill="#78350f" />
      {/* Spur points with flame tips */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 12 + Math.cos(rad) * 4;
        const y1 = 12 + Math.sin(rad) * 4;
        const x2 = 12 + Math.cos(rad) * 7;
        const y2 = 12 + Math.sin(rad) * 7;
        return (
          <g key={i}>
            <line 
              x1={x1} 
              y1={y1} 
              x2={x2} 
              y2={y2} 
              stroke={`url(#${gradId})`} 
              strokeWidth="1.5" 
              strokeLinecap="round"
              filter={`url(#${glowId})`}
            />
            {/* Flame tip */}
            <circle cx={x2} cy={y2} r="0.8" fill="#fbbf24" filter={`url(#${glowId})`} />
          </g>
        );
      })}
      {/* Center sparkle */}
      <path d="M12 10 L12.5 9.5 M12 10 L11.5 9.5 M12 14 L12.5 14.5 M12 14 L11.5 14.5" stroke="#fde68a" strokeWidth="0.8" strokeLinecap="round" opacity="0.9" />
    </svg>
  );
}

// Heart Lasso Icon - Wild at Heart
export function HeartLassoIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `heartLassoGrad-${id}`;
  const ropeId = `ropeGrad-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
        <linearGradient id={ropeId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#d4a574" />
          <stop offset="50%" stopColor="#c4956a" />
          <stop offset="100%" stopColor="#a67c52" />
        </linearGradient>
      </defs>
      {/* Lasso rope loop */}
      <ellipse cx="12" cy="13" rx="8" ry="6" stroke={`url(#${ropeId})`} strokeWidth="2" fill="none" opacity="0.8" />
      <ellipse cx="12" cy="13" rx="7.3" ry="5.3" stroke="#8b6f47" strokeWidth="0.8" fill="none" opacity="0.4" />
      {/* Rope tail */}
      <path d="M4 13 Q2 14, 3 16" stroke={`url(#${ropeId})`} strokeWidth="2" strokeLinecap="round" />
      <path d="M3.5 13.5 Q1.8 14.3, 2.7 16" stroke="#8b6f47" strokeWidth="0.8" strokeLinecap="round" opacity="0.4" />
      {/* Heart in center */}
      <path
        d="M12 18l-1.2-1.1C8.4 14.8 7 13.4 7 11.75 7 10.5 8 9.5 9.25 9.5c.7 0 1.35.32 1.75.82.4-.5 1.05-.82 1.75-.82C14 9.5 15 10.5 15 11.75c0 1.65-1.4 3.05-3.8 5.15L12 18z"
        fill={`url(#${gradId})`}
        opacity="0.9"
      />
      {/* Heart glow */}
      <ellipse cx="12" cy="13" rx="2" ry="2.5" fill="#fbbf24" opacity="0.2" />
    </svg>
  );
}

// Fringe Boot Icon - Style & Attitude
export function FringeBootIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `fringeBootGrad-${id}`;
  const glowId = `fringeGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="50%" stopColor="#451a03" />
          <stop offset="100%" stopColor="#292524" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="0.8" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      {/* Boot body */}
      <path 
        d="M8 20 L8 12 Q8 8, 10 7 L14 7 Q16 8, 16 12 L16 20 Z" 
        fill={`url(#${gradId})`}
        stroke="#d97706"
        strokeWidth="1"
      />
      {/* Boot sole */}
      <rect x="7" y="20" width="10" height="1.5" rx="0.5" fill="#292524" stroke="#78350f" strokeWidth="0.5" />
      {/* Boot heel */}
      <rect x="13" y="19" width="3" height="2.5" rx="0.3" fill="#292524" stroke="#78350f" strokeWidth="0.5" />
      {/* Fringe strands - flowing down */}
      {[8.5, 10, 11.5, 13, 14.5, 16].map((x, i) => (
        <g key={i}>
          <line x1={x} y1="12" x2={x - 0.3} y2="16" stroke="#d97706" strokeWidth="0.8" strokeLinecap="round" opacity="0.8" />
          <line x1={x} y1="13" x2={x - 0.5} y2="17" stroke="#f59e0b" strokeWidth="0.6" strokeLinecap="round" opacity="0.6" />
        </g>
      ))}
      {/* Western stitching pattern */}
      <path d="M10 9 Q12 9.5, 14 9" stroke="#d97706" strokeWidth="0.8" fill="none" strokeDasharray="1,1" opacity="0.7" />
      {/* Spur accent */}
      <circle cx="15" cy="19" r="1" fill="#fbbf24" filter={`url(#${glowId})`} opacity="0.8" />
      <circle cx="15" cy="19" r="0.4" fill="#451a03" />
      {/* Sparkles on metal */}
      <path d="M15 18 L15.3 17.7 M15 20 L15.3 20.3" stroke="#fde68a" strokeWidth="0.4" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

// Hat Silhouette Icon - Outlaw Focus & Mystery
export function HatSilhouetteIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `hatSilhouetteGrad-${id}`;
  const glowId = `hatSilhouetteGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1c1917" />
          <stop offset="50%" stopColor="#0c0a09" />
          <stop offset="100%" stopColor="#000000" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="0.8" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      {/* Hat brim - wide silhouette */}
      <ellipse 
        cx="12" 
        cy="16" 
        rx="10" 
        ry="2.5" 
        fill={`url(#${gradId})`}
        stroke="#d97706" 
        strokeWidth="0.8"
        opacity="0.9"
      />
      {/* Hat crown - classic western shape */}
      <path 
        d="M6.5 16 Q6.5 9, 12 7 Q17.5 9, 17.5 16 Z" 
        fill={`url(#${gradId})`}
        stroke="#d97706"
        strokeWidth="0.8"
        opacity="0.9"
      />
      {/* Hat crease/pinch */}
      <path d="M9.5 10 Q12 8, 14.5 10" stroke="#d97706" strokeWidth="1" fill="none" opacity="0.6" />
      {/* Hat band with buckle */}
      <ellipse cx="12" cy="15" rx="5" ry="0.6" fill="#78350f" opacity="0.9" />
      {/* Western buckle detail */}
      <rect x="11" y="14.5" width="2" height="1" rx="0.3" fill="#fbbf24" filter={`url(#${glowId})`} />
      <rect x="11.4" y="14.7" width="1.2" height="0.6" rx="0.2" fill="#451a03" />
      {/* Edge highlight - outlaw glow */}
      <ellipse cx="12" cy="7" rx="1.5" ry="0.8" fill="#d97706" opacity="0.3" />
      {/* Mysterious shadow underneath brim */}
      <ellipse cx="12" cy="15.5" rx="8" ry="1" fill="#000000" opacity="0.4" />
      {/* Subtle star on buckle */}
      <path d="M12 14.8 L12.2 15 L12 15.2 L11.8 15 Z" fill="#fde68a" opacity="0.8" />
    </svg>
  );
}

// Outlaw Luxe Crown Icon - High-End Rebel with Western Edge
export function OutlawLuxeCrownIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `luxeCrownGrad-${id}`;
  const gemGradId = `gemGrad-${id}`;
  const glowId = `crownGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id={gemGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="1.2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Crown base - tattered/western style */}
      <path 
        d="M5 17 L6 12 L8 14 L12 10 L16 14 L18 12 L19 17 Z" 
        fill={`url(#${gradId})`}
        stroke="#d97706"
        strokeWidth="1.2"
        filter={`url(#${glowId})`}
      />
      
      {/* Crown points - edgy western spikes */}
      <path d="M6 12 L6.5 8 L7 12" fill={`url(#${gradId})`} stroke="#d97706" strokeWidth="0.8" />
      <path d="M12 10 L12 6 L12 10" fill={`url(#${gradId})`} stroke="#d97706" strokeWidth="0.8" />
      <path d="M18 12 L17.5 8 L17 12" fill={`url(#${gradId})`} stroke="#d97706" strokeWidth="0.8" />
      
      {/* Center spike taller - outlaw attitude */}
      <path d="M11.5 6 L12 4 L12.5 6 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="0.6" filter={`url(#${glowId})`} />
      
      {/* Luxe gems/studs on crown */}
      <circle cx="9" cy="13.5" r="1" fill={`url(#${gemGradId})`} filter={`url(#${glowId})`} opacity="0.95" />
      <circle cx="12" cy="13.5" r="1.2" fill={`url(#${gemGradId})`} filter={`url(#${glowId})`} opacity="0.95" />
      <circle cx="15" cy="13.5" r="1" fill={`url(#${gemGradId})`} filter={`url(#${glowId})`} opacity="0.95" />
      
      {/* Center gem inner sparkle */}
      <circle cx="12" cy="13.5" r="0.5" fill="#fde68a" opacity="0.9" />
      
      {/* Western decorative stitching */}
      <path d="M7 15 L17 15" stroke="#78350f" strokeWidth="0.6" strokeDasharray="2,1.5" opacity="0.7" />
      
      {/* Crown band - leather texture */}
      <rect x="5.5" y="16.5" width="13" height="1.5" rx="0.3" fill="#78350f" opacity="0.8" />
      <rect x="6" y="17" width="12" height="0.5" rx="0.2" fill="#d97706" opacity="0.5" />
      
      {/* Tattered edges - rebel details */}
      <path d="M7.5 17 L7.3 18" stroke="#d97706" strokeWidth="0.4" strokeLinecap="round" opacity="0.6" />
      <path d="M10 17 L9.8 18.2" stroke="#d97706" strokeWidth="0.4" strokeLinecap="round" opacity="0.6" />
      <path d="M14 17 L14.2 18.2" stroke="#d97706" strokeWidth="0.4" strokeLinecap="round" opacity="0.6" />
      <path d="M16.5 17 L16.7 18" stroke="#d97706" strokeWidth="0.4" strokeLinecap="round" opacity="0.6" />
      
      {/* Sparkles around gems */}
      <path d="M8 12.5 L8.4 12.1 M10 12.5 L10.4 12.1" stroke="#fde68a" strokeWidth="0.5" strokeLinecap="round" opacity="0.8" />
      <path d="M13.5 12.5 L13.9 12.1 M15.5 12.5 L15.9 12.1" stroke="#fde68a" strokeWidth="0.5" strokeLinecap="round" opacity="0.8" />
      
      {/* Center star above main gem */}
      <path d="M12 11.5 L12.3 11.8 L12 12.1 L11.7 11.8 Z" fill="#fde68a" opacity="0.9" />
    </svg>
  );
}

// No BS Revolver Icon - Real Talk, Real Badass
export function NoBSRevolverIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `revolverGrad-${id}`;
  const metalGradId = `metalGrad-${id}`;
  const glowId = `revolverGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="50%" stopColor="#451a03" />
          <stop offset="100%" stopColor="#292524" />
        </linearGradient>
        <linearGradient id={metalGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#d4d4d8" />
          <stop offset="50%" stopColor="#a1a1aa" />
          <stop offset="100%" stopColor="#71717a" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Revolver barrel */}
      <rect 
        x="4" 
        y="11" 
        width="10" 
        height="2.5" 
        rx="0.5" 
        fill={`url(#${metalGradId})`}
        stroke="#52525b"
        strokeWidth="0.8"
        filter={`url(#${glowId})`}
      />
      
      {/* Barrel tip - darker metal */}
      <rect x="3.5" y="11.2" width="1" height="2.1" rx="0.3" fill="#18181b" stroke="#52525b" strokeWidth="0.4" />
      
      {/* Revolver cylinder */}
      <circle 
        cx="13" 
        cy="12.25" 
        r="2.5" 
        fill={`url(#${gradId})`}
        stroke="#d97706"
        strokeWidth="1"
        filter={`url(#${glowId})`}
      />
      
      {/* Cylinder chambers - 6 bullet slots */}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x = 13 + Math.cos(rad) * 1.2;
        const y = 12.25 + Math.sin(rad) * 1.2;
        return (
          <circle 
            key={i}
            cx={x} 
            cy={y} 
            r="0.35" 
            fill="#1c1917" 
            stroke="#78350f" 
            strokeWidth="0.3"
          />
        );
      })}
      
      {/* Center pin */}
      <circle cx="13" cy="12.25" r="0.5" fill="#52525b" stroke="#a1a1aa" strokeWidth="0.3" />
      
      {/* Revolver grip - wooden */}
      <path 
        d="M14.5 10.5 Q15.5 10, 16.5 10.5 L17.5 13 Q17 14, 16 14.5 Q15 15, 14.5 14 Z" 
        fill={`url(#${gradId})`}
        stroke="#78350f"
        strokeWidth="0.8"
      />
      
      {/* Grip texture - wood grain */}
      <path d="M15.2 11 Q15.8 11.5, 15.5 12.5" stroke="#451a03" strokeWidth="0.5" fill="none" opacity="0.6" />
      <path d="M16 11 Q16.5 11.5, 16.3 13" stroke="#451a03" strokeWidth="0.5" fill="none" opacity="0.6" />
      
      {/* Hammer */}
      <rect x="14" y="9.5" width="1.2" height="1.5" rx="0.3" fill="#71717a" stroke="#52525b" strokeWidth="0.5" />
      <circle cx="14.6" cy="9.2" r="0.4" fill="#a1a1aa" />
      
      {/* Trigger */}
      <path d="M14 13.5 Q14 14.2, 13.5 14.2 Q13.2 14.2, 13.2 13.8" stroke="#d97706" strokeWidth="0.8" fill="none" />
      
      {/* Trigger guard */}
      <path d="M13.5 13 Q12.5 13.5, 12.5 14.5 Q12.5 15, 13.5 15 L14 14.5" stroke={`url(#${metalGradId})`} strokeWidth="1" fill="none" />
      
      {/* Flash/smoke from barrel - "no BS" emphasis */}
      <g opacity="0.9">
        {/* Muzzle flash - outer glow */}
        <path d="M3 11 L1.5 10.5 L2 12.25 L1.5 14 L3 13.5" fill="#fbbf24" opacity="0.8" filter={`url(#${glowId})`} />
        <path d="M3 11.5 L2 11 L2.5 12.25 L2 13.5 L3 13" fill="#f97316" opacity="0.9" filter={`url(#${glowId})`} />
        
        {/* Fire sparks */}
        <circle cx="2" cy="10.5" r="0.5" fill="#fbbf24" filter={`url(#${glowId})`} />
        <circle cx="1.8" cy="14" r="0.5" fill="#f97316" filter={`url(#${glowId})`} />
        <circle cx="1.5" cy="12.25" r="0.4" fill="#fde68a" filter={`url(#${glowId})`} />
      </g>
      
      {/* Bullet casings detail on cylinder - enhanced */}
      <circle cx="13" cy="9.75" r="0.5" fill="#fbbf24" opacity="0.85" filter={`url(#${glowId})`} />
      
      {/* Additional glow rings for emphasis */}
      <circle cx="13" cy="12.25" r="3.5" stroke="#d97706" strokeWidth="0.5" fill="none" opacity="0.3" filter={`url(#${glowId})`} />
      <circle cx="13" cy="12.25" r="4" stroke="#fbbf24" strokeWidth="0.3" fill="none" opacity="0.2" filter={`url(#${glowId})`} />
      
      {/* Metal shine highlights */}
      <path d="M5 11.5 L8 11.5" stroke="#e4e4e7" strokeWidth="0.4" opacity="0.6" strokeLinecap="round" />
      <path d="M13.5 10 Q14 10, 14.5 10.5" stroke="#d4d4d8" strokeWidth="0.4" opacity="0.5" strokeLinecap="round" />
      
      {/* Engraving on barrel - western detail */}
      <path d="M6 12.25 L7.5 12.25" stroke="#78350f" strokeWidth="0.3" strokeDasharray="0.5,0.3" opacity="0.7" />
    </svg>
  );
}

// Fire-Lit Pole Icon - Small & Elegant for Services
export function FirePoleIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `firePoleGrad-${id}`;
  const flameGradId = `flameGrad-${id}`;
  const glowId = `firePoleGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#a1a1aa" />
          <stop offset="50%" stopColor="#71717a" />
          <stop offset="100%" stopColor="#52525b" />
        </linearGradient>
        <linearGradient id={flameGradId} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Pole - vertical chrome */}
      <rect x="11" y="4" width="2" height="16" rx="1" fill={`url(#${gradId})`} stroke="#a1a1aa" strokeWidth="0.5" />
      
      {/* Flame wrapping around pole - left side */}
      <path 
        d="M9 14 Q8 12, 9 10 Q9.5 8, 10 7 Q10.5 9, 10 11 Q9.5 13, 10 14.5 Z" 
        fill={`url(#${flameGradId})`}
        opacity="0.9"
        filter={`url(#${glowId})`}
      />
      
      {/* Flame wrapping around pole - right side */}
      <path 
        d="M15 14 Q16 12, 15 10 Q14.5 8, 14 7 Q13.5 9, 14 11 Q14.5 13, 14 14.5 Z" 
        fill={`url(#${flameGradId})`}
        opacity="0.9"
        filter={`url(#${glowId})`}
      />
      
      {/* Center flame - brightest */}
      <ellipse cx="12" cy="11" rx="2.5" ry="4" fill="#fbbf24" opacity="0.4" filter={`url(#${glowId})`} />
      
      {/* Inner flame wisps */}
      <path d="M12 13 Q11.5 11, 12 9" stroke="#fde68a" strokeWidth="1" strokeLinecap="round" fill="none" opacity="0.8" />
      <path d="M10.5 12 Q10 10.5, 10.5 9" stroke="#fbbf24" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M13.5 12 Q14 10.5, 13.5 9" stroke="#fbbf24" strokeWidth="0.8" strokeLinecap="round" fill="none" opacity="0.7" />
      
      {/* Sparks */}
      <circle cx="9" cy="8" r="0.6" fill="#fbbf24" filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="15" cy="9" r="0.5" fill="#f97316" filter={`url(#${glowId})`} opacity="0.8" />
      <circle cx="11" cy="15" r="0.4" fill="#fde68a" filter={`url(#${glowId})`} opacity="0.9" />
    </svg>
  );
}

// Fire-Lit Cowgirl Hat Icon - For Private Sessions
export function FireHatIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `fireHatGrad-${id}`;
  const flameGradId = `hatFlameGrad-${id}`;
  const glowId = `fireHatGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="50%" stopColor="#451a03" />
          <stop offset="100%" stopColor="#1c1917" />
        </linearGradient>
        <linearGradient id={flameGradId} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Hat brim */}
      <ellipse cx="12" cy="15" rx="9" ry="2.5" fill={`url(#${gradId})`} stroke="#d97706" strokeWidth="0.6" opacity="0.95" />
      
      {/* Hat crown */}
      <path d="M7 15 Q7 9, 12 7 Q17 9, 17 15 Z" fill={`url(#${gradId})`} stroke="#d97706" strokeWidth="0.6" opacity="0.95" />
      
      {/* Flame glow behind hat */}
      <ellipse cx="12" cy="13" rx="8" ry="6" fill={`url(#${flameGradId})`} opacity="0.25" filter={`url(#${glowId})`} style={{ mixBlendMode: 'screen' }} />
      
      {/* Hat band */}
      <ellipse cx="12" cy="14.5" rx="5" ry="0.7" fill="#78350f" opacity="0.9" />
      <rect x="11" y="14" width="2" height="1.2" rx="0.3" fill="#fbbf24" filter={`url(#${glowId})`} />
      
      {/* Fire wisps around edges */}
      <path d="M6 11 Q5.5 9, 6 7.5" stroke={`url(#${flameGradId})`} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.7" filter={`url(#${glowId})`} />
      <path d="M18 11 Q18.5 9, 18 7.5" stroke={`url(#${flameGradId})`} strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.7" filter={`url(#${glowId})`} />
      
      {/* Ember sparks */}
      <circle cx="8" cy="10" r="0.5" fill="#fbbf24" filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="16" cy="10" r="0.5" fill="#f97316" filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="12" cy="6" r="0.6" fill="#fde68a" filter={`url(#${glowId})`} opacity="0.9" />
    </svg>
  );
}

// Fire-Lit Playing Card Icon - For Workshops
export function FireCardIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `fireCardGrad-${id}`;
  const flameGradId = `cardFlameGrad-${id}`;
  const glowId = `fireCardGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f5f5f4" />
          <stop offset="100%" stopColor="#d6d3d1" />
        </linearGradient>
        <linearGradient id={flameGradId} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Card background with fire glow */}
      <rect x="6" y="4" width="12" height="16" rx="1.5" fill={`url(#${gradId})`} stroke="#a8a29e" strokeWidth="0.5" />
      
      {/* Fire glow behind card */}
      <rect x="5" y="3" width="14" height="18" rx="2" fill={`url(#${flameGradId})`} opacity="0.3" filter={`url(#${glowId})`} />
      
      {/* Ace of Hearts - top left */}
      <text x="7.5" y="7.5" fill="#dc2626" style={{ fontSize: '3px', fontWeight: 'bold' }}>A</text>
      <path d="M8.5 6.5 L9 7 L8.5 7.5 L8 7 Z" fill="#dc2626" transform="scale(1.2) translate(-0.5, 0)" />
      
      {/* Large heart center */}
      <path
        d="M12 15.5l-2.5-2.3C8.2 12.2 7.5 11.2 7.5 10.2c0-1.1.9-2 2-2 .6 0 1.2.3 1.5.8.3-.5.9-.8 1.5-.8 1.1 0 2 .9 2 2 0 1-0.7 2-2 3L12 15.5z"
        fill={`url(#${flameGradId})`}
        filter={`url(#${glowId})`}
        opacity="0.95"
      />
      
      {/* Inner glow on heart */}
      <ellipse cx="11.5" cy="11" rx="2" ry="2.5" fill="#fbbf24" opacity="0.3" />
      
      {/* Ace of Hearts - bottom right (rotated) */}
      <text x="15.5" y="19" fill="#dc2626" style={{ fontSize: '3px', fontWeight: 'bold' }} transform="rotate(180 16 18)">A</text>
      <path d="M15.5 19.5 L16 19 L15.5 18.5 L15 19 Z" fill="#dc2626" transform="scale(1.2) translate(0.5, 0)" />
      
      {/* Flame sparks around card */}
      <circle cx="5" cy="8" r="0.5" fill="#fbbf24" filter={`url(#${glowId})`} opacity="0.8" />
      <circle cx="19" cy="12" r="0.5" fill="#f97316" filter={`url(#${glowId})`} opacity="0.8" />
      <circle cx="7" cy="19" r="0.4" fill="#fde68a" filter={`url(#${glowId})`} opacity="0.9" />
    </svg>
  );
}

// Fire-Lit Microphone & Boots Icon - For Performances
export function FireMicBootsIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `fireMicBootsGrad-${id}`;
  const bootGradId = `bootGrad2-${id}`;
  const flameGradId = `micFlameGrad-${id}`;
  const glowId = `fireMicBootsGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#71717a" />
          <stop offset="100%" stopColor="#3f3f46" />
        </linearGradient>
        <linearGradient id={bootGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#292524" />
        </linearGradient>
        <linearGradient id={flameGradId} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Spotlight/glow from above */}
      <ellipse cx="12" cy="8" rx="6" ry="10" fill={`url(#${flameGradId})`} opacity="0.2" filter={`url(#${glowId})`} />
      
      {/* Microphone */}
      <ellipse cx="9" cy="8" rx="1.8" ry="2.5" fill={`url(#${gradId})`} stroke="#52525b" strokeWidth="0.5" />
      <rect x="8.2" y="10" width="1.6" height="5" rx="0.3" fill={`url(#${gradId})`} stroke="#52525b" strokeWidth="0.4" />
      <circle cx="9" cy="8" r="1" fill="#a1a1aa" opacity="0.6" />
      
      {/* Mic shine */}
      <ellipse cx="9" cy="7" rx="0.8" ry="1.2" fill="#d4d4d8" opacity="0.5" />
      
      {/* Boot - right side */}
      <path d="M14 16 L14 13 Q14 11, 15 10.5 L17 10.5 Q18 11, 18 13 L18 16 Z" fill={`url(#${bootGradId})`} stroke="#d97706" strokeWidth="0.6" />
      <rect x="13.5" y="16" width="5" height="1" rx="0.3" fill="#292524" stroke="#78350f" strokeWidth="0.4" />
      
      {/* Boot fringe */}
      <path d="M14.5 13 L14.3 15" stroke="#d97706" strokeWidth="0.5" strokeLinecap="round" opacity="0.7" />
      <path d="M15.5 13 L15.3 15.5" stroke="#d97706" strokeWidth="0.5" strokeLinecap="round" opacity="0.7" />
      <path d="M16.5 13 L16.3 15.5" stroke="#d97706" strokeWidth="0.5" strokeLinecap="round" opacity="0.7" />
      <path d="M17.5 13 L17.3 15" stroke="#d97706" strokeWidth="0.5" strokeLinecap="round" opacity="0.7" />
      
      {/* Spur on boot */}
      <circle cx="17.5" cy="15.5" r="0.8" fill="#fbbf24" filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="17.5" cy="15.5" r="0.3" fill="#451a03" />
      
      {/* Fire sparks */}
      <circle cx="9" cy="5" r="0.5" fill="#fbbf24" filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="7" cy="7" r="0.4" fill="#f97316" filter={`url(#${glowId})`} opacity="0.8" />
      <circle cx="16" cy="9" r="0.5" fill="#fde68a" filter={`url(#${glowId})`} opacity="0.9" />
    </svg>
  );
}

// Fire-Lit Boot Print Icon - For Location
export function FireBootPrintIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `fireBootPrintGrad-${id}`;
  const flameGradId = `bootFlameGrad-${id}`;
  const glowId = `fireBootPrintGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="50%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <linearGradient id={flameGradId} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Fire glow halo */}
      <ellipse cx="12" cy="12" rx="10" ry="10" fill={`url(#${flameGradId})`} opacity="0.2" filter={`url(#${glowId})`} />
      
      {/* Boot sole - western shape */}
      <path 
        d="M8 10 Q7 11, 7 13 L7 16 Q7 17, 8 17.5 L16 17.5 Q17 17, 17 16 L17 13 Q17 11, 16 10 Z" 
        fill={`url(#${gradId})`}
        stroke="#d97706"
        strokeWidth="0.8"
        opacity="0.9"
      />
      
      {/* Boot heel */}
      <rect x="14" y="17" width="3" height="2.5" rx="0.5" fill={`url(#${gradId})`} stroke="#d97706" strokeWidth="0.6" />
      
      {/* Boot tread marks */}
      <path d="M9 12 L15 12" stroke="#78350f" strokeWidth="0.8" strokeLinecap="round" opacity="0.8" />
      <path d="M9 14 L15 14" stroke="#78350f" strokeWidth="0.8" strokeLinecap="round" opacity="0.8" />
      <path d="M9 16 L15 16" stroke="#78350f" strokeWidth="0.8" strokeLinecap="round" opacity="0.8" />
      
      {/* Spur detail */}
      <circle cx="16" cy="18.5" r="1" fill="#fbbf24" stroke="#d97706" strokeWidth="0.5" filter={`url(#${glowId})`} opacity="0.95" />
      <circle cx="16" cy="18.5" r="0.4" fill="#451a03" />
      
      {/* Fire sparks around boot */}
      <circle cx="6" cy="11" r="0.5" fill="#fbbf24" filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="18" cy="13" r="0.5" fill="#f97316" filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="11" cy="8" r="0.4" fill="#fde68a" filter={`url(#${glowId})`} opacity="0.9" />
      
      {/* Boot texture details */}
      <path d="M10 11 Q10.5 10.5, 11 11" stroke="#b45309" strokeWidth="0.4" fill="none" opacity="0.6" />
      <path d="M13 13 Q13.5 12.5, 14 13" stroke="#b45309" strokeWidth="0.4" fill="none" opacity="0.6" />
    </svg>
  );
}

// Fire-Lit Scorched Envelope Icon - For Email
export function FireEnvelopeIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `fireEnvelopeGrad-${id}`;
  const paperGradId = `paperGrad-${id}`;
  const flameGradId = `envFlameGrad-${id}`;
  const glowId = `fireEnvelopeGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={paperGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e7e5e4" />
          <stop offset="50%" stopColor="#d6d3d1" />
          <stop offset="100%" stopColor="#a8a29e" />
        </linearGradient>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#292524" />
        </linearGradient>
        <linearGradient id={flameGradId} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Fire glow behind */}
      <rect x="3" y="7" width="18" height="11" rx="1.5" fill={`url(#${flameGradId})`} opacity="0.25" filter={`url(#${glowId})`} />
      
      {/* Envelope body */}
      <rect x="4" y="8" width="16" height="10" rx="1" fill={`url(#${paperGradId})`} stroke="#d97706" strokeWidth="0.8" />
      
      {/* Scorched/burnt edges */}
      <path d="M5 8 Q6 8.5, 7 8" stroke="#78350f" strokeWidth="0.6" strokeLinecap="round" opacity="0.7" />
      <path d="M17 8 Q18 8.5, 19 8" stroke="#78350f" strokeWidth="0.6" strokeLinecap="round" opacity="0.7" />
      <path d="M5 17.5 Q6 17, 7 17.5" stroke="#451a03" strokeWidth="0.6" strokeLinecap="round" opacity="0.6" />
      
      {/* Envelope flap - sealed */}
      <path d="M4 8 L12 13 L20 8" stroke="#d97706" strokeWidth="0.8" fill="none" />
      <path d="M4 8 L12 13 L20 8 L20 8 L12 8 Z" fill={`url(#${gradId})`} opacity="0.6" />
      
      {/* Wax seal with flame */}
      <circle cx="12" cy="13" r="2" fill={`url(#${flameGradId})`} filter={`url(#${glowId})`} opacity="0.95" />
      <circle cx="12" cy="13" r="1.5" fill="#dc2626" opacity="0.8" />
      <text x="12" y="14.2" textAnchor="middle" fill="#fbbf24" style={{ fontSize: '3px', fontWeight: 'bold' }}>S</text>
      
      {/* Fire wisps from seal */}
      <path d="M11 10.5 Q10.5 9, 11 8" stroke={`url(#${flameGradId})`} strokeWidth="1" strokeLinecap="round" fill="none" opacity="0.7" filter={`url(#${glowId})`} />
      <path d="M13 10.5 Q13.5 9, 13 8" stroke={`url(#${flameGradId})`} strokeWidth="1" strokeLinecap="round" fill="none" opacity="0.7" filter={`url(#${glowId})`} />
      
      {/* Ember sparks */}
      <circle cx="9" cy="10" r="0.4" fill="#fbbf24" filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="15" cy="11" r="0.5" fill="#f97316" filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="12" cy="7" r="0.5" fill="#fde68a" filter={`url(#${glowId})`} opacity="0.9" />
    </svg>
  );
}

// Fire-Lit Lasso Calendar Icon - For Book a Class
export function FireLassoCalendarIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `fireLassoCalGrad-${id}`;
  const ropeGradId = `ropeGrad2-${id}`;
  const flameGradId = `lassoFlameGrad-${id}`;
  const glowId = `fireLassoCalGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f5f5f4" />
          <stop offset="100%" stopColor="#d6d3d1" />
        </linearGradient>
        <linearGradient id={ropeGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="50%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <linearGradient id={flameGradId} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Fire glow */}
      <circle cx="12" cy="12" r="11" fill={`url(#${flameGradId})`} opacity="0.2" filter={`url(#${glowId})`} />
      
      {/* Calendar body */}
      <rect x="6" y="7" width="12" height="11" rx="1.5" fill={`url(#${gradId})`} stroke="#a8a29e" strokeWidth="0.6" />
      
      {/* Calendar header */}
      <rect x="6" y="7" width="12" height="2.5" rx="1.5" fill="#78350f" />
      <circle cx="8.5" cy="8.2" r="0.5" fill="#d97706" />
      <circle cx="15.5" cy="8.2" r="0.5" fill="#d97706" />
      
      {/* Calendar grid */}
      <line x1="7" y1="11" x2="17" y2="11" stroke="#a8a29e" strokeWidth="0.4" />
      <line x1="7" y1="13" x2="17" y2="13" stroke="#a8a29e" strokeWidth="0.4" />
      <line x1="7" y1="15" x2="17" y2="15" stroke="#a8a29e" strokeWidth="0.4" />
      <line x1="9.5" y1="9.5" x2="9.5" y2="17.5" stroke="#a8a29e" strokeWidth="0.4" />
      <line x1="12" y1="9.5" x2="12" y2="17.5" stroke="#a8a29e" strokeWidth="0.4" />
      <line x1="14.5" y1="9.5" x2="14.5" y2="17.5" stroke="#a8a29e" strokeWidth="0.4" />
      
      {/* Highlighted date */}
      <circle cx="12" cy="14" r="1.2" fill={`url(#${flameGradId})`} filter={`url(#${glowId})`} opacity="0.9" />
      
      {/* Lasso rope looping around calendar */}
      <path 
        d="M18 10 Q20 8, 20 6 Q20 4, 18 4 Q16 4, 16 6 Q16 8, 18 10" 
        stroke={`url(#${ropeGradId})`}
        strokeWidth="1.2"
        fill="none"
        filter={`url(#${glowId})`}
        opacity="0.95"
      />
      
      {/* Rope texture */}
      <path 
        d="M17.5 9 Q19.5 7, 19.5 6" 
        stroke="#b45309"
        strokeWidth="0.5"
        fill="none"
        opacity="0.6"
      />
      
      {/* Lasso knot */}
      <circle cx="18" cy="10" r="0.8" fill="#d97706" stroke="#78350f" strokeWidth="0.5" filter={`url(#${glowId})`} />
      
      {/* Fire sparks */}
      <circle cx="19" cy="5" r="0.4" fill="#fbbf24" filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="16.5" cy="7" r="0.5" fill="#f97316" filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="12" cy="17.5" r="0.4" fill="#fde68a" filter={`url(#${glowId})`} opacity="0.9" />
    </svg>
  );
}

// Fire-Lit Cowboy Hat Icon - For "Hat Tipped"
export function FireCowboyHatIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const gradId = `fireHatGrad-${id}`;
  const leatherGradId = `leatherHatGrad-${id}`;
  const flameGradId = `hatFlameGrad-${id}`;
  const glowId = `fireHatGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={leatherGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="50%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="50%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <linearGradient id={flameGradId} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Fire glow halo */}
      <ellipse cx="12" cy="12" rx="11" ry="11" fill={`url(#${flameGradId})`} opacity="0.2" filter={`url(#${glowId})`} />
      
      {/* Hat crown - western style */}
      <path 
        d="M7 11 Q7 7, 12 7 Q17 7, 17 11 L17 13 L7 13 Z" 
        fill={`url(#${leatherGradId})`}
        stroke="#d97706"
        strokeWidth="0.8"
        opacity="0.95"
      />
      
      {/* Hat crease detail */}
      <path d="M9 10 Q12 8.5, 15 10" stroke="#451a03" strokeWidth="0.6" fill="none" opacity="0.7" />
      <path d="M12 7.5 L12 12" stroke="#451a03" strokeWidth="0.5" opacity="0.6" />
      
      {/* Hat band with buckle */}
      <rect x="7" y="12.5" width="10" height="1.5" rx="0.3" fill={`url(#${gradId})`} stroke="#d97706" strokeWidth="0.5" />
      <rect x="11" y="12.3" width="2" height="2" rx="0.3" fill="#fbbf24" stroke="#b45309" strokeWidth="0.4" filter={`url(#${glowId})`} opacity="0.95" />
      <circle cx="12" cy="13.3" r="0.4" fill="#451a03" />
      
      {/* Hat brim - wide western style */}
      <ellipse 
        cx="12" 
        cy="14.5" 
        rx="9" 
        ry="2.5" 
        fill={`url(#${leatherGradId})`}
        stroke="#d97706"
        strokeWidth="0.8"
        opacity="0.95"
      />
      
      {/* Brim shadow detail */}
      <ellipse cx="12" cy="14.5" rx="8" ry="2" fill="#000000" opacity="0.15" />
      
      {/* Curved brim edges */}
      <path 
        d="M3.5 14.5 Q12 16, 20.5 14.5" 
        stroke="#b45309" 
        strokeWidth="0.6" 
        fill="none" 
        opacity="0.6"
      />
      
      {/* Fire sparks around hat */}
      <circle cx="5" cy="11" r="0.5" fill="#fbbf24" filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="19" cy="12" r="0.5" fill="#f97316" filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="12" cy="5" r="0.4" fill="#fde68a" filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="8" cy="7" r="0.4" fill="#f97316" filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="16" cy="8" r="0.4" fill="#fbbf24" filter={`url(#${glowId})`} opacity="0.9" />
      
      {/* Leather texture lines */}
      <path d="M8 11 Q9 10, 10 11" stroke="#92400e" strokeWidth="0.3" fill="none" opacity="0.5" />
      <path d="M14 11 Q15 10, 16 11" stroke="#92400e" strokeWidth="0.3" fill="none" opacity="0.5" />
    </svg>
  );
}

// Fire Flame Icon - For "Fire Lit"
export function FireFlameIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const flameGradId = `flameMainGrad-${id}`;
  const innerGradId = `flameInnerGrad-${id}`;
  const glowId = `flameGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id={flameGradId} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="30%" stopColor="#f97316" />
          <stop offset="60%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
        <linearGradient id={innerGradId} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#f97316" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Outer glow */}
      <ellipse cx="12" cy="14" rx="10" ry="10" fill={`url(#${flameGradId})`} opacity="0.25" filter={`url(#${glowId})`} />
      
      {/* Main flame - outer */}
      <path 
        d="M12 20 Q8 18, 8 14 Q8 10, 10 8 Q11 6, 12 3 Q13 6, 14 8 Q16 10, 16 14 Q16 18, 12 20 Z" 
        fill={`url(#${flameGradId})`}
        filter={`url(#${glowId})`}
        opacity="0.95"
      />
      
      {/* Flame wisp - left */}
      <path 
        d="M10 16 Q7 14, 8 11 Q8.5 9, 10 8 Q9.5 10, 10 12 Q10.5 14, 10 16 Z" 
        fill={`url(#${flameGradId})`}
        opacity="0.8"
      />
      
      {/* Flame wisp - right */}
      <path 
        d="M14 16 Q17 14, 16 11 Q15.5 9, 14 8 Q14.5 10, 14 12 Q13.5 14, 14 16 Z" 
        fill={`url(#${flameGradId})`}
        opacity="0.8"
      />
      
      {/* Inner flame - hot core */}
      <path 
        d="M12 18 Q10 16, 10 13 Q10 11, 11 10 Q11.5 8.5, 12 6 Q12.5 8.5, 13 10 Q14 11, 14 13 Q14 16, 12 18 Z" 
        fill={`url(#${innerGradId})`}
        filter={`url(#${glowId})`}
        opacity="0.9"
      />
      
      {/* Brightest center */}
      <ellipse cx="12" cy="13" rx="1.5" ry="3" fill="#fde68a" opacity="0.8" filter={`url(#${glowId})`} />
      
      {/* Flame tip highlights */}
      <path d="M12 3 Q11.5 4, 11.5 5" stroke="#fde68a" strokeWidth="1" strokeLinecap="round" opacity="0.8" />
      <path d="M12 3 Q12.5 4, 12.5 5" stroke="#fbbf24" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
      
      {/* Dancing embers */}
      <circle cx="9" cy="9" r="0.5" fill="#fbbf24" filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="15" cy="10" r="0.5" fill="#f97316" filter={`url(#${glowId})`} opacity="0.9" />
      <circle cx="11" cy="6" r="0.4" fill="#fde68a" filter={`url(#${glowId})`} opacity="0.95" />
      <circle cx="13" cy="7" r="0.4" fill="#fbbf24" filter={`url(#${glowId})`} opacity="0.95" />
      
      {/* Flickering details */}
      <path d="M10.5 12 Q10 13, 10.5 14" stroke="#fbbf24" strokeWidth="0.5" fill="none" opacity="0.6" />
      <path d="M13.5 12 Q14 13, 13.5 14" stroke="#fbbf24" strokeWidth="0.5" fill="none" opacity="0.6" />
    </svg>
  );
}

// Subtle Ember Icon - For countdown decorative elements (less emoji-like)
export function EmberIcon(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  const emberGradId = `emberGrad-${id}`;
  const glowId = `emberGlow-${id}`;
  
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <radialGradient id={emberGradId}>
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="40%" stopColor="#fbbf24" />
          <stop offset="70%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#dc2626" />
        </radialGradient>
        <filter id={glowId}>
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Outer glow halo */}
      <circle cx="12" cy="12" r="8" fill={`url(#${emberGradId})`} opacity="0.15" filter={`url(#${glowId})`} />
      
      {/* Main ember core */}
      <circle cx="12" cy="12" r="4" fill={`url(#${emberGradId})`} opacity="0.9" filter={`url(#${glowId})`} />
      
      {/* Inner hot spot */}
      <circle cx="12" cy="12" r="2" fill="#fde68a" opacity="0.95" />
      
      {/* Subtle sparkle */}
      <circle cx="10" cy="10" r="0.8" fill="#fde68a" opacity="0.9" filter={`url(#${glowId})`} />
    </svg>
  );
}

// Flickering Flame Button - Interactive entrance button
export function FlickeringFlameButton({ onClick }: { onClick: () => void }) {
  const id = useId();
  const flameGradId = `flameButtonGrad-${id}`;
  const glowId = `flameButtonGlow-${id}`;
  
  return (
    <motion.button
      onClick={onClick}
      className="relative group cursor-pointer bg-transparent border-none"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Enter Site"
    >
      {/* Outer glow pulse */}
      <motion.div
        className="absolute inset-0 rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(251,191,36,0.6) 0%, rgba(249,115,22,0.4) 40%, transparent 70%)'
        }}
        animate={{
          scale: [1.2, 1.5, 1.2],
          opacity: [0.5, 0.8, 0.5]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />

      {/* Main flame SVG */}
      <svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10"
      >
        <defs>
          <linearGradient id={flameGradId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="30%" stopColor="#fbbf24" />
            <stop offset="60%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
          <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Main flame body - flickers */}
        <motion.path
          d="M60 20 C55 25, 50 35, 50 50 C50 70, 55 85, 60 90 C65 85, 70 70, 70 50 C70 35, 65 25, 60 20 Z"
          fill={`url(#${flameGradId})`}
          filter={`url(#${glowId})`}
          animate={{
            d: [
              "M60 20 C55 25, 50 35, 50 50 C50 70, 55 85, 60 90 C65 85, 70 70, 70 50 C70 35, 65 25, 60 20 Z",
              "M60 18 C54 24, 48 36, 48 52 C48 72, 54 87, 60 92 C66 87, 72 72, 72 52 C72 36, 66 24, 60 18 Z",
              "M60 22 C56 26, 52 34, 52 48 C52 68, 56 83, 60 88 C64 83, 68 68, 68 48 C68 34, 64 26, 60 22 Z",
              "M60 20 C55 25, 50 35, 50 50 C50 70, 55 85, 60 90 C65 85, 70 70, 70 50 C70 35, 65 25, 60 20 Z"
            ],
            opacity: [0.95, 1, 0.9, 0.95]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />

        {/* Secondary flame layer - adds depth */}
        <motion.path
          d="M60 30 C57 33, 55 40, 55 50 C55 65, 57 75, 60 80 C63 75, 65 65, 65 50 C65 40, 63 33, 60 30 Z"
          fill="#fbbf24"
          opacity="0.7"
          animate={{
            scaleY: [1, 1.1, 0.95, 1],
            opacity: [0.7, 0.85, 0.6, 0.7]
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.2
          }}
        />

        {/* Inner flame core - white hot center */}
        <motion.path
          d="M60 40 C58 42, 57 46, 57 52 C57 60, 58 66, 60 70 C62 66, 63 60, 63 52 C63 46, 62 42, 60 40 Z"
          fill="#fde68a"
          opacity="0.9"
          animate={{
            scaleY: [1, 1.15, 0.9, 1],
            opacity: [0.9, 1, 0.8, 0.9]
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.4
          }}
        />

        {/* Flame wisps - dancing tips */}
        {[0, 1, 2].map((i) => (
          <motion.path
            key={i}
            d={`M${55 + i * 5} ${25 + i * 2} Q${58 + i * 2} ${15 + i}, ${60 + i * 2} ${10 - i}`}
            stroke="#fbbf24"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
            animate={{
              d: [
                `M${55 + i * 5} ${25 + i * 2} Q${58 + i * 2} ${15 + i}, ${60 + i * 2} ${10 - i}`,
                `M${54 + i * 5} ${23 + i * 2} Q${57 + i * 2} ${13 + i}, ${59 + i * 2} ${8 - i}`,
                `M${56 + i * 5} ${26 + i * 2} Q${59 + i * 2} ${16 + i}, ${61 + i * 2} ${11 - i}`,
                `M${55 + i * 5} ${25 + i * 2} Q${58 + i * 2} ${15 + i}, ${60 + i * 2} ${10 - i}`
              ],
              opacity: [0.8, 0.6, 0.9, 0.8]
            }}
            transition={{
              duration: 0.8 + i * 0.2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.15
            }}
          />
        ))}

        {/* Glowing sparks around flame */}
        {[...Array(8)].map((_, i) => {
          const angle = (i * 360) / 8;
          const radius = 45;
          const x = 60 + Math.cos((angle * Math.PI) / 180) * radius;
          const y = 55 + Math.sin((angle * Math.PI) / 180) * radius;
          
          return (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r="1.5"
              fill={i % 2 === 0 ? '#fbbf24' : '#f97316'}
              filter={`url(#${glowId})`}
              animate={{
                opacity: [0, 0.8, 0],
                scale: [0, 1.5, 0],
                y: [y, y - 15]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.25,
                ease: 'easeOut'
              }}
            />
          );
        })}
      </svg>

      {/* Click hint text */}
      <motion.div
        className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap"
        animate={{
          opacity: [0.6, 1, 0.6]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        <span
          className="tracking-[0.2em] uppercase text-sm"
          style={{
            fontFamily: "'Playfair Display SC', Georgia, serif",
            fontWeight: 600,
            background: 'linear-gradient(to bottom, #fbbf24, #f59e0b)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.9)) drop-shadow(0 0 12px rgba(251,191,36,0.5))'
          }}
        >
          Click to Enter
        </span>
      </motion.div>
    </motion.button>
  );
}
