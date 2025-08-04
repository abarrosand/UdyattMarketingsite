import logoImg from "@assets/logo udyatt_1754340171827.png";

interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = "", size = 40 }: LogoProps) {
  return (
    <img 
      src={logoImg}
      alt="Udyatt Marketing Logo"
      width={size} 
      height={size} 
      className={className}
      style={{ objectFit: 'contain' }}
    />
  );
}
