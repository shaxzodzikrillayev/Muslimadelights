import type { CSSProperties } from 'react';
import './BrandLogo.scss';

interface ArtworkProps {
  goldId: string;
  crescentMaskId: string;
}

/** The emblem artwork. Shared by the standalone logo and the intro's shards. */
export function MarkArtwork({ goldId, crescentMaskId }: ArtworkProps) {
  const gold = `url(#${goldId})`;

  return (
    <g>
      <circle cx="100" cy="100" r="87" fill="none" stroke={gold} strokeWidth="1.8" />
      <circle
        cx="100"
        cy="100"
        r="79.5"
        fill="none"
        stroke="#0F7A5C"
        strokeOpacity="0.26"
        strokeWidth="1"
      />
      <path
        d="M32 122 A72 72 0 0 1 168 122"
        fill="none"
        stroke={gold}
        strokeOpacity="0.36"
        strokeWidth="1"
      />

      {/* Crescent: a warm gold disc with an offset cut-out. */}
      <g mask={`url(#${crescentMaskId})`}>
        <circle cx="100" cy="38" r="15" fill={gold} />
      </g>

      {/* Serif monogram, outlined in gold. */}
      <text
        x="100"
        y="127"
        textAnchor="middle"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="92"
        fontWeight="500"
        letterSpacing="-4"
        fill="#0F7A5C"
      >
        M
      </text>
      <text
        x="100"
        y="127"
        textAnchor="middle"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="92"
        fontWeight="500"
        letterSpacing="-4"
        fill="none"
        stroke={gold}
        strokeWidth="0.75"
        opacity="0.92"
      >
        M
      </text>

      {/* A quietly dessert-inspired serving motif beneath the monogram. */}
      <path
        d="M73 145c0-7 12-12 27-12s27 5 27 12"
        fill="none"
        stroke={gold}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M73 145c0 6 12 10 27 10s27-4 27-10"
        fill="none"
        stroke="#0F7A5C"
        strokeOpacity="0.72"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M80 151c5 3 12 4 20 4s15-1 20-4"
        fill="none"
        stroke={gold}
        strokeOpacity="0.55"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="73" cy="145" r="2" fill={gold} />
      <circle cx="127" cy="145" r="2" fill={gold} />
      <circle cx="29" cy="100" r="2" fill={gold} opacity="0.8" />
      <circle cx="171" cy="100" r="2" fill={gold} opacity="0.8" />
    </g>
  );
}

interface LogoMarkProps {
  idPrefix?: string;
  className?: string;
  style?: CSSProperties;
  label?: string;
}

export function LogoMark({
  idPrefix = 'md',
  className,
  style,
  label,
}: LogoMarkProps) {
  const goldId = `${idPrefix}-gold`;
  const crescentMaskId = `${idPrefix}-crescent`;

  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B88A22" />
          <stop offset="46%" stopColor="#F3DFA0" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>
        <mask id={crescentMaskId} maskUnits="userSpaceOnUse">
          <rect width="200" height="200" fill="#fff" />
          <circle cx="107" cy="33" r="14" fill="#000" />
        </mask>
      </defs>
      <MarkArtwork goldId={goldId} crescentMaskId={crescentMaskId} />
    </svg>
  );
}

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
  showTagline?: boolean;
  idPrefix?: string;
}

export function BrandLogo({
  className = '',
  compact = false,
  showTagline = false,
  idPrefix = 'md-brand',
}: BrandLogoProps) {
  return (
    <div
      className={`brand-logo${compact ? ' brand-logo--compact' : ''} ${className}`.trim()}
    >
      <LogoMark
        idPrefix={idPrefix}
        className="brand-logo__mark"
        label="Muslima Delights emblem"
      />
      <div className="brand-logo__identity">
        <span className="brand-logo__name">MUSLIMA</span>
        <span className="brand-logo__divider" aria-hidden="true">
          <i />
        </span>
        <span className="brand-logo__subname">DELIGHTS</span>
      </div>
      {showTagline && <p className="brand-logo__tagline">A little taste of happiness.</p>}
    </div>
  );
}
