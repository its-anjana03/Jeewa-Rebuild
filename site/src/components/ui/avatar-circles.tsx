import Image from "next/image";
import { cn } from "@/lib/utils";

/** Overlapping portraits of real students (after Magic UI Avatar Circles). */
export function AvatarCircles({ people, className, ring = "ring-jeewa-900" }: { people: { name: string; image: string }[]; className?: string; ring?: string }) {
  return (
    <div className={cn("flex -space-x-3", className)}>
      {people.map((p) => (
        <span key={p.name} className={cn("relative size-11 overflow-hidden rounded-full ring-[3px]", ring)}>
          <Image src={p.image} alt={p.name} fill sizes="44px" className="object-cover object-[50%_25%]" />
        </span>
      ))}
    </div>
  );
}
