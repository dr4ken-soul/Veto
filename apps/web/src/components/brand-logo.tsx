import Image from 'next/image';

type BrandLogoProps = {
  size?: number;
  priority?: boolean;
};

/** The emblem is the only visible brand mark. The accessible name remains Veto. */
export default function BrandLogo({ size = 38, priority = false }: BrandLogoProps) {
  return (
    <Image
      src="/logo.png"
      alt="Veto"
      width={size}
      height={size}
      priority={priority}
      className="object-contain"
    />
  );
}
