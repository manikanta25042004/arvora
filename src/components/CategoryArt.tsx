import React, { useState } from 'react';

interface CategoryArtProps {
  title: string;
  image?: string;
  imagePosition?: string;
  tone: 'forest' | 'pine' | 'sage' | 'alabaster' | 'moss';
  motif?: string;
  index?: string;
  className?: string;
  aspectClass?: string;
}

const TONE_MAP = {
  forest: { bg: 'bg-[#3B2366]', stroke: '#6CE09C', muted: 'rgba(232,240,252,0.28)', text: 'text-[#FAF6EC]' },
  pine: { bg: 'bg-[#1E4680]', stroke: '#C8E0FF', muted: 'rgba(250,246,236,0.22)', text: 'text-[#FAF6EC]' },
  moss: { bg: 'bg-[#1A6B4D]', stroke: '#FAF6EC', muted: 'rgba(108,224,156,0.34)', text: 'text-[#FAF6EC]' },
  sage: { bg: 'bg-[#EDE7F8]', stroke: '#3B2366', muted: 'rgba(37,99,184,0.20)', text: 'text-[#3B2366]' },
  alabaster: { bg: 'bg-[#E6F5EC]', stroke: '#1A6B4D', muted: 'rgba(37,99,184,0.20)', text: 'text-[#1A6B4D]' },
};

function renderMotif(motif: string, stroke: string, muted: string) {
  switch (motif) {
    case 'waveform':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <path d="M10 80 Q 45 20 80 80 T 150 80 T 230 80" fill="none" stroke={stroke} strokeWidth="2.5" />
          <path d="M10 92 Q 45 48 80 92 T 150 92 T 230 92" fill="none" stroke={muted} strokeWidth="2" />
          <circle cx="80" cy="80" r="4" fill={stroke} />
          <circle cx="150" cy="80" r="4" fill={stroke} />
        </svg>
      );
    case 'arcs':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <circle cx="120" cy="145" r="48" fill="none" stroke={stroke} strokeWidth="2" />
          <circle cx="120" cy="145" r="82" fill="none" stroke={muted} strokeWidth="1.5" />
          <circle cx="120" cy="145" r="116" fill="none" stroke={stroke} strokeOpacity="0.45" strokeWidth="1.5" />
        </svg>
      );
    case 'aperture':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <circle cx="120" cy="80" r="52" fill="none" stroke={stroke} strokeWidth="2" />
          <circle cx="120" cy="80" r="24" fill="none" stroke={muted} strokeWidth="2" />
          <line x1="68" y1="80" x2="172" y2="80" stroke={muted} strokeWidth="1" />
          <line x1="120" y1="28" x2="120" y2="132" stroke={muted} strokeWidth="1" />
        </svg>
      );
    case 'frame':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <rect x="38" y="30" width="164" height="100" rx="6" fill="none" stroke={stroke} strokeWidth="2" />
          <rect x="64" y="48" width="112" height="64" rx="4" fill="none" stroke={muted} strokeWidth="1.5" />
          <polygon points="108,64 142,80 108,96" fill={stroke} fillOpacity="0.85" />
        </svg>
      );
    case 'rows':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <path d="M24 128 C 72 96, 128 96, 216 128" fill="none" stroke={stroke} strokeWidth="2" />
          <path d="M24 102 C 76 70, 134 70, 216 102" fill="none" stroke={muted} strokeWidth="2" />
          <path d="M24 76 C 80 46, 140 46, 216 76" fill="none" stroke={stroke} strokeOpacity="0.55" strokeWidth="1.75" />
          <circle cx="120" cy="48" r="10" fill="none" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'circuit':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <polyline points="20,120 75,120 95,80 155,80 175,45 220,45" fill="none" stroke={stroke} strokeWidth="2" />
          <polyline points="20,60 65,60 85,105 190,105" fill="none" stroke={muted} strokeWidth="1.5" />
          <circle cx="95" cy="80" r="6" fill={stroke} />
          <circle cx="155" cy="80" r="6" fill="none" stroke={stroke} strokeWidth="2" />
          <circle cx="175" cy="45" r="5" fill={stroke} />
        </svg>
      );
    case 'grid':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <rect x="44" y="28" width="44" height="44" rx="6" fill="none" stroke={stroke} strokeWidth="2" />
          <rect x="98" y="28" width="44" height="44" rx="6" fill={muted} />
          <rect x="152" y="28" width="44" height="44" rx="6" fill="none" stroke={muted} strokeWidth="1.5" />
          <rect x="44" y="84" width="98" height="44" rx="6" fill="none" stroke={muted} strokeWidth="1.5" />
          <rect x="152" y="84" width="44" height="44" rx="6" fill={stroke} fillOpacity="0.85" />
        </svg>
      );
    case 'nodes':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <line x1="60" y1="80" x2="120" y2="42" stroke={muted} strokeWidth="1.5" />
          <line x1="60" y1="80" x2="120" y2="118" stroke={muted} strokeWidth="1.5" />
          <line x1="120" y1="42" x2="180" y2="80" stroke={stroke} strokeWidth="2" />
          <line x1="120" y1="118" x2="180" y2="80" stroke={stroke} strokeWidth="2" />
          <circle cx="60" cy="80" r="8" fill={stroke} />
          <circle cx="120" cy="42" r="7" fill="none" stroke={stroke} strokeWidth="2" />
          <circle cx="120" cy="118" r="7" fill="none" stroke={stroke} strokeWidth="2" />
          <circle cx="180" cy="80" r="10" fill={stroke} fillOpacity="0.25" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <circle cx="120" cy="80" r="52" fill="none" stroke={muted} strokeWidth="1.5" />
          <polygon points="120,34 134,80 120,126 106,80" fill="none" stroke={stroke} strokeWidth="2" />
          <circle cx="120" cy="80" r="5" fill={stroke} />
        </svg>
      );
    case 'orbit':
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <ellipse cx="120" cy="80" rx="72" ry="28" fill="none" stroke={stroke} strokeWidth="1.8" transform="rotate(-18 120 80)" />
          <ellipse cx="120" cy="80" rx="72" ry="28" fill="none" stroke={muted} strokeWidth="1.5" transform="rotate(24 120 80)" />
          <circle cx="120" cy="80" r="9" fill={stroke} />
          <circle cx="176" cy="54" r="5" fill={stroke} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 240 160" className="w-full h-full" aria-hidden="true">
          <rect x="44" y="38" width="152" height="84" rx="12" fill="none" stroke={muted} strokeWidth="1.5" />
          <rect x="64" y="54" width="112" height="52" rx="8" fill="none" stroke={stroke} strokeWidth="2" />
          <line x1="88" y1="80" x2="152" y2="80" stroke={stroke} strokeWidth="2" />
        </svg>
      );
  }
}

export const CategoryArt: React.FC<CategoryArtProps> = ({
  title,
  image,
  imagePosition = 'object-center',
  tone,
  motif = 'layers',
  index,
  className = '',
  aspectClass = 'aspect-[4/3]',
}) => {
  const [failed, setFailed] = useState(false);
  const style = TONE_MAP[tone];

  if (image && !failed) {
    return (
      <div className={`relative overflow-hidden ${style.bg} ${aspectClass} ${className}`}>
        <img
          src={image}
          alt={title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imagePosition} transition-transform duration-500 editorial-ease group-hover:scale-[1.03]`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${style.bg} ${style.text} ${aspectClass} flex items-center justify-center p-6 ${className}`}
    >
      <div className="w-full h-full max-w-[240px] flex items-center justify-center opacity-95 transition-transform duration-500 editorial-ease group-hover:scale-[1.04]">
        {renderMotif(motif, style.stroke, style.muted)}
      </div>
      {index && (
        <span className="absolute top-4 left-5 text-xs font-mono tabular-nums opacity-70">
          {index}
        </span>
      )}
    </div>
  );
};
