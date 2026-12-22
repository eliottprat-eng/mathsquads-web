import type { Metadata } from "next";
import { LevelJsonLd } from "@/components/level/LevelPage";
import { prepaPage as data } from "@/lib/level-pages";

export const metadata: Metadata = {
  title: data.title,
  description: data.metaDescription,
  alternates: { canonical: data.path },
  openGraph: { title: data.title, description: data.metaDescription, url: data.path },
  twitter: { title: data.title, description: data.metaDescription },
};

export default function CpgePostbacLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LevelJsonLd data={data} />
      {children}
    </>
  );
}
