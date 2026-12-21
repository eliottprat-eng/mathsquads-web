import type { Metadata } from "next";
import CityPage from "@/components/city/CityPage";
import { colombesPage as data } from "@/lib/city-pages";

export const metadata: Metadata = {
  title: data.title,
  description: data.metaDescription,
  alternates: { canonical: data.path },
  openGraph: { title: data.title, description: data.ogDescription, url: data.path },
  twitter: { title: data.title, description: data.ogDescription },
};

export default function CoursMathsColombesPage() {
  return <CityPage data={data} />;
}
