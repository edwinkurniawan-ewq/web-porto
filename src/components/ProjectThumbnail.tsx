import Image from "next/image";
import { Terminal } from "lucide-react";

interface ProjectThumbnailProps {
  src: string | null;
  alt: string;
  title: string;
}

export function ProjectThumbnail({ src, alt, title }: ProjectThumbnailProps) {
  if (!src) {
    return (
      <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-base border border-neutral-200 bg-neutral-50 px-4 text-center dark:border-neutral-800 dark:bg-neutral-950">
        <Terminal
          size={24}
          className="text-neutral-400 dark:text-neutral-500"
          aria-hidden="true"
        />
        <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
          {title}
        </span>
      </div>
    );
  }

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
