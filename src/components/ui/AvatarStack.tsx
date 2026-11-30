import Image from "next/image";
import { avatarProfs } from "@/lib/featured-profs";

// Pile de portraits qui se chevauchent : preuve visuelle qu'il y a de vraies
// personnes derrière le service.
export default function AvatarStack({
  size = 40,
  ring = "ring-cream",
}: {
  size?: number;
  ring?: string;
}) {
  return (
    <div className="flex -space-x-2.5" aria-hidden="true">
      {avatarProfs.map((p) => (
        <div
          key={p.name}
          className={`relative rounded-full overflow-hidden ring-2 ${ring} bg-cream-soft`}
          style={{ width: size, height: size }}
        >
          <Image src={p.photo} alt="" fill sizes={`${size * 2}px`} className="object-cover" />
        </div>
      ))}
    </div>
  );
}
