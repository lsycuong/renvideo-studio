import type { Metadata } from "next";
import "./styles/marketing.css";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "OMni AI",
    description: "",
  };
}

export default async function LocaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
