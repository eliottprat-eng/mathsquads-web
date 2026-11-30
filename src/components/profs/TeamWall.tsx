import Image from "next/image";
import { teamProfs } from "@/lib/featured-profs";

// Trombinoscope de toute l'équipe pour l'en-tête de /profs. La dernière case
// porte une note manuscrite (4 colonnes : 13 visages + note sur 3 cases ;
// 5 colonnes sur mobile : 13 visages + note sur 2 cases).
export default function TeamWall() {
  const count = teamProfs.length;
  return (
    <div className="relative max-w-[480px] lg:ml-auto lg:-translate-y-16">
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
        <li className="col-span-2 md:col-span-3 flex items-center pl-1 md:pl-3">
          <p className="flex items-start gap-1.5 font-hand text-coral-dark leading-tight text-xl md:text-[1.7rem] rotate-[-3deg]">
            {/* Flèche vers les visages, à gauche */}
            <svg aria-hidden="true" width="40" height="30" viewBox="0 0 40 30" className="flex-shrink-0 mt-1 w-7 md:w-10">
              <path d="M38 24 C 30 26, 14 22, 5 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M4 15 L 5 7 L 13 9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>
              {count} profs,
              <br />
              choisis un par un
            </span>
          </p>
        </li>
      </ul>
    </div>
  );
}
