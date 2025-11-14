export default function OffshoreBrückeLogo() {
  return (
    <svg width="420" height="100" viewBox="0 0 500 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Dots above bridge */}
      <circle cx="40" cy="20" r="7" fill="#2F4F6F" />
      <circle cx="60" cy="12" r="8" fill="#2F4F6F" />
      <circle cx="80" cy="18" r="7" fill="#2F4F6F" />

      {/* Bridge arch */}
      <path
        d="M 30 70 Q 30 30 55 30 Q 80 30 80 70"
        stroke="#2F4F6F"
        strokeWidth="12"
        fill="none"
        strokeLinecap="round"
      />

      {/* Bridge vertical supports */}
      <line x1="55" y1="30" x2="55" y2="70" stroke="#2F4F6F" strokeWidth="8" />

      {/* Text: OffshoreBrücke */}
      <text x="130" y="85" fontFamily="Arial, sans-serif" fontSize="52" fontWeight="bold" fill="#2F4F6F">
        OffshoreBrücke
      </text>
    </svg>
  )
}
