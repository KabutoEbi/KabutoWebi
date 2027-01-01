import Image from "next/image";

type Props = { src: string; alt?: string; className?: string };

// The building links and office controls use this same 9:16 coordinate system.
export default function SceneImage({ src, alt = "", className }: Props) {
  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      width={900}
      height={1600}
      unoptimized
      loading="eager"
    />
  );
}
