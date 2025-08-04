import logoImg from "@assets/WhatsApp Image 2025-07-18 at 05.35.19_1754339170108.jpeg";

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
