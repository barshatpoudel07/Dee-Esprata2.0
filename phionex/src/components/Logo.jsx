import logo from "../assets/brand/phionex-logo-transparent.png";

const sizes = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-16 w-16",
  xl: "h-28 w-28",
};

function Logo({ size = "md", className = "" }) {
  return (
    <img
      src={logo}
      alt="Phionex"
      className={`${sizes[size]} object-contain ${className}`}
      draggable={false}
    />
  );
}

export default Logo;
