import type { Metadata } from "next";
import { noIndexMetadata } from "@/lib/seo";

export const metadata: Metadata = noIndexMetadata({
  title: "決済確認",
  description: "Docsの決済内容を確認するページです。",
  path: "/success",
});

export default function SuccessLayout({ children }: { children: React.ReactNode }) {
  return children;
}
