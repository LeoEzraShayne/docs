import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "無料デモ | AIドキュメント生成ツール",
  description:
    "Docsが生成する要件定義書12シートのプレビューを、ログイン不要の無料デモで確認できます。正式生成とExcel出力はログイン後に利用できます。",
  path: "/demo",
});

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
