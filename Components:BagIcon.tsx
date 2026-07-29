type Props = { accent?: string; size?: number };

export default function BagIcon({ accent = "#1A1A1A", size = 120 }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M55 80 Q55 45 100 45 Q145 45 145 80 L150 175 Q150 185 140 185 L60 185 Q50 185 50 175 Z"
        fill={accent}
        fillOpacity="0.22"
        stroke={accent}
        strokeWidth="2"
      />
      <path d="M75 80 Q75 55 100 55 Q125 55 125 80" stroke={accent} strokeWidth="2.5" fill="none" />
      <circle cx="100" cy="115" r="3" fill={accent} />
      <rect x="70" y="130" width="60" height="2" fill={accent} fillOpacity="0.4" />
    </svg>
  );
}
