import Image from "next/image";

type Variant = "horizontal" | "stacked";

const files = {
  horizontal: { dark: "/logo-horizontal.png", light: "/logo-horizontal-light.png", w: 1180, h: 200 },
  stacked: { dark: "/logo-stacked.png", light: "/logo-stacked-light.png", w: 647, h: 400 },
};

export default function Logo({
  variant = "horizontal",
  onDark = false,
  className = "h-10 w-auto",
}: {
  variant?: Variant;
  onDark?: boolean; // always show the light version (e.g. footer)
  className?: string;
}) {
  const f = files[variant];
  const alt = "MetricForge Technologies";
  // Tells the browser how wide the logo really is on screen, so it downloads a small file
  const sizes = variant === "horizontal" ? "240px" : "160px";

  if (onDark) {
    return <Image src={f.light} alt={alt} sizes={sizes} width={f.w} height={f.h} className={className} />;
  }

  return (
    <>
      <Image src={f.dark} alt={alt} sizes={sizes} width={f.w} height={f.h} className={`${className} dark:hidden`} priority />
      <Image src={f.light} alt="" aria-hidden="true" sizes={sizes} width={f.w} height={f.h} className={`${className} hidden dark:block`} priority />
    </>
  );
}