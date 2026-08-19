import type { Metadata } from "next";
import { noIndexMetadata } from "@/lib/seo";

export const metadata: Metadata = noIndexMetadata({
  title: "アカウント",
  description: "Docsのアカウントと購入履歴を管理するページです。",
  path: "/account",
});

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return children;
}
