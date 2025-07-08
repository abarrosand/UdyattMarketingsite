interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = "", size = 40 }: LogoProps) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 200 200" 
      className={className}
    >
      <defs>
        <clipPath id="circleClip">
          <circle cx="100" cy="100" r="90"/>
        </clipPath>
      </defs>
      
      {/* Main circle background */}
      <circle cx="100" cy="100" r="90" fill="#8B2635"/>
      
      {/* Spiral pattern inspired by the original logo */}
      <g clipPath="url(#circleClip)">
        <path 
          d="M 100 30 
             A 35 35 0 0 1 135 100 
             A 35 35 0 0 1 100 135 
             A 35 35 0 0 1 65 100 
             A 35 35 0 0 1 100 65 
             A 15 15 0 0 1 115 100 
             A 15 15 0 0 1 100 115 
             A 15 15 0 0 1 85 100 
             A 15 15 0 0 1 100 85" 
          fill="none" 
          stroke="#F8F9FA" 
          strokeWidth="8" 
          strokeLinecap="round"
        />
        
        {/* Inner spiral detail */}
        <circle cx="100" cy="100" r="25" fill="none" stroke="#F8F9FA" strokeWidth="6"/>
        <circle cx="100" cy="100" r="45" fill="none" stroke="#F8F9FA" strokeWidth="4"/>
        
        {/* Central accent */}
        <circle cx="100" cy="100" r="8" fill="#F8F9FA"/>
        
        {/* Stylized eye/target effect */}
        <ellipse cx="100" cy="100" rx="60" ry="20" fill="none" stroke="#F8F9FA" strokeWidth="3" opacity="0.7"/>
        <ellipse cx="100" cy="100" rx="20" ry="60" fill="none" stroke="#F8F9FA" strokeWidth="3" opacity="0.7"/>
      </g>
    </svg>
  );
}
