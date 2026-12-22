import type { Metadata } from "next";
import LevelPage from "@/components/level/LevelPage";
import { terminalePage as data } from "@/lib/level-pages";

export const metadata: Metadata = {
  title: data.title,
  description: data.metaDescription,
  alternates: { canonical: data.path },
  openGraph: { title: data.title, description: data.metaDescription, url: data.path },
  twitter: { title: data.title, description: data.metaDescription },
};

export default function CoursMathsTerminalePage() {
  return <LevelPage data={data} />;
}
