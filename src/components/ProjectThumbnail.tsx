import Image from "next/image";

interface ProjectThumbnailProps {
  src: string;
  alt: string;
  title: string;
}

export function ProjectThumbnail({ src, alt }: ProjectThumbnailProps) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-base border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 560px"
        className="object-cover"
      />
    </div>
  );
}
