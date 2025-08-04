import logoImg from "@assets/logo_udyatt-removebg-preview_1754341583884.png";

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
