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
      <circle cx="100" cy="100" r="90" fill="#8B2635"/>
      <circle cx="100" cy="100" r="70" fill="#F8F9FA"/>
      <circle cx="100" cy="100" r="50" fill="#8B2635"/>
      <circle cx="100" cy="100" r="30" fill="#F8F9FA"/>
      <circle cx="100" cy="100" r="15" fill="#8B2635"/>
      <path d="M40 100 Q100 40 160 100 Q100 160 40 100" fill="#F8F9FA"/>
    </svg>
  );
}
