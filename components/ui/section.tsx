import { cn } from "@/lib/utils";

// Vertikal ritm. Ikki qo'shni bo'lim chekkalari qo'shiladi (past + tepa), shuning
// uchun qiymatlar ixcham: "full" + "full" katta ekranda 128px bo'shliq beradi.
const densities = {
  full: "py-12 md:py-14 lg:py-16",
  mid: "py-10 md:py-12 lg:py-14",
  band: "py-8 md:py-10",
} as const;

const surfaces = {
  base: "bg-bg",
  elevated: "bg-bg-elevated",
} as const;

export function Section({
  id,
  labelledBy,
  ariaLabel,
  density = "full",
  surface = "base",
  className,
  children,
}: {
  id?: string;
  labelledBy?: string;
  ariaLabel?: string;
  density?: keyof typeof densities;
  surface?: keyof typeof surfaces;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={ariaLabel}
      className={cn(
        "scroll-mt-20",
        densities[density],
        // Sahifaning birinchi bo'limi: header fixed (kontent ustida turadi), shuning
        // uchun tepa chekka header balandligi + havo bo'lishi shart
        "first:pt-[100px] md:first:pt-[108px] lg:first:pt-[116px]",
        surfaces[surface],
        className
      )}
    >
      {children}
    </section>
  );
}
