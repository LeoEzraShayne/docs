import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/card";
import { JsonLd } from "@/components/seo/json-ld";
import {
  breadcrumbJsonLd,
  operatorName,
  organizationJsonLd,
  pageMetadata,
  siteUrl,
  supportEmail,
} from "@/lib/seo";

const title = "Docsについて・AIドキュメント生成ツールの運営情報";
const description =
  "Docsの公式サイト、運営者、対象ユーザー、対応文書、主要機能、利用上の注意、問い合わせ先をまとめた公式情報です。";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <article className="space-y-8 py-8">
      <JsonLd data={organizationJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "ホーム", path: "/" },
          { name: "Docsについて", path: "/about" },
        ])}
      />
      <Card className="micro-grid rounded-2xl p-8 md:p-10">
        <p className="text-xs uppercase tracking-[0.28em] text-amber-300">
          About Docs
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-50 md:text-5xl">
          Docsについて
        </h1>
        <p className="mt-5 max-w-4xl text-base leading-8 text-slate-300 md:text-lg">
          Docsは、日本のシステム開発現場向けに、要件定義書、基本設計書、詳細設計書、単体テスト仕様書、結合テスト仕様書のたたき台をAIで作成するWebサービスです。
        </p>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-slate-50">公式情報</h2>
          <dl className="mt-5 space-y-4 text-sm leading-7">
            <div>
              <dt className="text-slate-500">サービス名称</dt>
              <dd className="text-slate-200">Docs</dd>
            </div>
            <div>
              <dt className="text-slate-500">公式サイト</dt>
              <dd>
                <a className="text-amber-200 hover:text-amber-100" href={siteUrl}>
                  {siteUrl}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">運営</dt>
              <dd className="text-slate-200">{operatorName}</dd>
            </div>
            <div>
              <dt className="text-slate-500">問い合わせ</dt>
              <dd>
                <a
                  className="text-amber-200 hover:text-amber-100"
                  href={`mailto:${supportEmail}`}
                >
                  {supportEmail}
                </a>
              </dd>
            </div>
          </dl>
        </Card>

        <Card className="rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-slate-50">対象ユーザーと用途</h2>
          <p className="mt-4 text-sm leading-8 text-slate-300">
            受託開発、SI、社内システム開発で、顧客ヒアリングや会議メモを文書の初稿へ整理し、関係者レビューの準備を進めたい担当者を対象としています。
          </p>
          <p className="mt-3 text-sm leading-8 text-slate-400">
            生成前のプレビュー、Excel出力、再生成、文書履歴管理に対応します。生成物はたたき台であり、正確性、案件固有の条件、最終合意は担当者による確認が必要です。
          </p>
        </Card>
      </div>

      <Card className="rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-slate-50">提供範囲と現在の制約</h2>
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="font-semibold text-slate-100">提供している機能</h3>
            <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-300">
              <li>要件定義書・設計書・テスト仕様書のAI生成</li>
              <li>生成前プレビューとExcel出力</li>
              <li>入力を見直した再生成と文書履歴管理</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-slate-100">現在提供していない機能</h3>
            <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-400">
              <li>複数人でのリアルタイム共同編集</li>
              <li>コメントと承認ワークフロー</li>
              <li>生成内容の無確認での完成・合意保証</li>
            </ul>
          </div>
        </div>
      </Card>

      <nav className="flex flex-wrap gap-4 text-sm" aria-label="運営情報へのリンク">
        <Link className="text-amber-200 hover:text-amber-100" href="/contact">
          お問い合わせ
        </Link>
        <Link className="text-amber-200 hover:text-amber-100" href="/privacy">
          プライバシーポリシー
        </Link>
        <Link className="text-amber-200 hover:text-amber-100" href="/terms">
          利用規約
        </Link>
        <Link
          className="text-amber-200 hover:text-amber-100"
          href="/specified-commercial-transaction"
        >
          特定商取引法に基づく表記
        </Link>
      </nav>
    </article>
  );
}
