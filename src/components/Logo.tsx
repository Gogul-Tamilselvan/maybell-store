import logoUrl from "@/assets/logo.png";

type LogoProps = {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: "h-10",
  md: "h-16",
  lg: "h-24",
};

export function Logo({ size = "md" }: LogoProps) {
  const heightClass = sizes[size] || sizes.md;

  return (
    <img 
      src={logoUrl} 
      alt="Maybell Logo" 
      className={`${heightClass} w-auto object-contain`} 
    />
  );
}
