import { cn } from "@/lib/utils";

type SectionShellProps = {
  id: string;
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
};

export function SectionShell({
  id,
  className,
  contentClassName,
  children,
}: SectionShellProps) {
  return (
    <section
      id={id}
      data-section
      className={cn("relative scroll-mt-28 py-20 sm:py-24 lg:py-28", className)}
    >
      <div
        className={cn("mx-auto w-full max-w-[1220px] px-6 lg:px-8", contentClassName)}
      >
        {children}
      </div>
    </section>
  );
}
