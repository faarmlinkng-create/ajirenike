import Link from "next/link";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  theme?: "light" | "dark";
  onClick?: () => void;
}

export function BrandLogo({
  size = "md",
  theme = "light",
  onClick,
}: BrandLogoProps) {
  const sizeClasses = {
    sm: { text: "text-xl", dot: "h-2 w-2" },
    md: { text: "text-2xl", dot: "h-2.5 w-2.5" },
    lg: { text: "text-4xl", dot: "h-3.5 w-3.5" },
  }[size];

  const textColor = theme === "light" ? "text-white" : "text-[#0A0A0A]";

  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label=".ajirenike home"
      className="group inline-flex items-baseline gap-0.5 select-none"
    >
      <span
        aria-hidden="true"
        className={`inline-block rounded-full bg-[#FF5500] transition-transform duration-300 group-hover:scale-125 ${sizeClasses.dot}`}
      />
      <span
        className={`font-display font-bold lowercase tracking-[-0.04em] ${sizeClasses.text} ${textColor}`}
      >
        ajirenike
      </span>
    </Link>
  );
}
