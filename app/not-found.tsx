import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/card";

export const metadata: Metadata = {
  title: "ページが見つかりません",
  description: "指定されたDocsのページは見つかりませんでした。",
  alternates: {
    canonical: null,
  },
};

export default function NotFoundPage() {
  return (
    <div className="py-12">
      <Card className="mx-auto max-w-2xl rounded-2xl p-8 text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-amber-300">404</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-50">
          ページが見つかりません
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-400">
          URLを確認するか、Docsのトップページから目的の情報を探してください。
        </p>
        <Link
          className="mt-6 inline-flex rounded-md bg-amber-400 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-amber-300"
          href="/"
        >
          トップページへ戻る
        </Link>
      </Card>
    </div>
  );
}
