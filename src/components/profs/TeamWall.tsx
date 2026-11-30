import Image from "next/image";
import { teamProfs } from "@/lib/featured-profs";

// Trombinoscope de toute l'équipe pour l'en-tête de /profs. La dernière case
// porte une note manuscrite (4 colonnes : 13 visages + note sur 3 cases ;
// 5 colonnes sur mobile : 13 visages + note sur 2 cases).
export default function TeamWall() {
  const count = teamProfs.length;
  return (
    <div className="relative max-w-[480px] lg:ml-auto">
      <ul className="grid grid-cols-5 md:grid-cols-4 gap-2 md:gap-3">
        {teamProfs.map((p, i) => (
          <li
            key={p.name}
            className={`relative aspect-square overflow-hidden rounded-xl md:rounded-2xl bg-cream-soft shadow-soft ${
              i % 3 === 1 ? "md:rotate-[1.5deg]" : i % 3 === 2 ? "md:-rotate-[1.5deg]" : ""
            }`}
            title={`${p.name} · ${p.school}`}
          >
            <Image
              src={p.photo}
              alt={`${p.name}, prof de maths MathSquads à ${p.city}`}
              fill
              sizes="(min-width:768px) 120px, 20vw"
              className="object-cover object-[center_25%]"
              priority={i < 4}
            />
          </li>
        ))}
        <li className="col-span-2 md:col-span-3 flex items-center pl-2 md:pl-4">
          <p className="font-hand text-coral-dark leading-tight text-xl md:text-[1.7rem] rotate-[-3deg]">
            {count} profs,
            <br />
            choisis un par un
            <svg aria-hidden="true" width="40" height="22" viewBox="0 0 40 22" className="inline-block ml-1 -mb-1">
              <path d="M2 4 C 12 18, 26 18, 36 8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M29 7 L 36 8 L 34 15" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </p>
        </li>
      </ul>
    </div>
  );
}
