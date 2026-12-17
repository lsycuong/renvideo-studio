import type { Metadata } from "next";
import "./styles/app.css";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Aloura - AI Video Generator",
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
