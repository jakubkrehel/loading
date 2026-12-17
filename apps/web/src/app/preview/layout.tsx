import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { type ReactNode, Suspense } from "react";
import RootDocument from "@/app/root-document";
import "@/styles/globals.css";

export const metadata: Metadata = {
  robots: { index: false },
  title: "Indicator preview",
};

export default function PreviewLayout({ children }: { children: ReactNode }) {
  if (
    process.env.NODE_ENV === "production" &&
    process.env.VERCEL_ENV !== "preview"
  ) {
    notFound();
  }

  return (
    <RootDocument className="bg-surface">
      <Suspense>{children}</Suspense>
    </RootDocument>
  );
}
