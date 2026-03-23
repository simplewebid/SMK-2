interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  light = false,
  className = "",
}: SectionHeadingProps) {
  const alignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[align];

  return (
    <div className={`mb-12 ${alignClass} ${className}`}>
      <h2
        className={`text-3xl md:text-4xl font-bold mb-4 relative inline-block ${
          light ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
        <span
          className={`absolute -bottom-2 ${
            align === "center" ? "left-1/2 -translate-x-1/2" : align === "left" ? "left-0" : "right-0"
          } w-16 h-1 bg-primary-500 rounded-full`}
        ></span>
      </h2>
      {subtitle && (
        <p className={`mt-4 text-lg max-w-2xl ${align === "center" ? "mx-auto" : ""} ${light ? "text-slate-300" : "text-slate-600"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
