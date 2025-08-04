import logoImg from "@assets/ChatGPT Image Jul 8, 2025, 11_11_49 AM_1751993255921.png";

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
