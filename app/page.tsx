import Link from "next/link";
import { Card } from "@/components/card";
import { SectionTitle } from "@/components/section-title";
import { JsonLd } from "@/components/seo/json-ld";
import { TrackedLink } from "@/components/seo/tracked-link";
import {
  faqJsonLd,
  homeFaq,
  organizationJsonLd,
  softwareApplicationJsonLd,
  websiteJsonLd,
} from "@/lib/seo";

const highlights = [
  "要件定義書・設計書・テスト仕様書に対応",
  "プレビュー確認後にExcel出力",
  "再生成と履歴管理でレビューを進めやすく",
];

export default function HomePage() {
  return (
    <div className="space-y-10 py-8">
      <JsonLd data={websiteJsonLd} />
      <JsonLd data={organizationJsonLd} />
      <JsonLd data={softwareApplicationJsonLd} />
      <JsonLd data={faqJsonLd(homeFaq)} />
      <section className="grid gap-8 lg:grid-cols-[1.4fr_0.9fr]">
        <Card className="micro-grid overflow-hidden rounded-2xl p-8 md:p-10">
          <SectionTitle
            kicker="AI Document Generator"
            title="Docs - 要件定義書・設計書・テスト仕様書をAIで作成"
            body="Docsは、日本のシステム開発現場向けに、要件定義書、基本設計書、詳細設計書、単体テスト仕様書、結合テスト仕様書のたたき台をAIで整理するWebサービスです。プレビュー確認後にExcel出力でき、再生成と履歴管理にも対応します。"
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <TrackedLink href="/login" eventName="seo_signup_click" ctaPosition="home:hero">ログインして作成する</TrackedLink>
            <TrackedLink href="/demo" eventName="seo_demo_click" ctaPosition="home:hero" variant="secondary">デモで試す</TrackedLink>
            <TrackedLink href="/pricing" eventName="seo_pricing_click" ctaPosition="home:hero" variant="ghost">料金を見る</TrackedLink>
          </div>
          <div className="mt-10 grid gap-3 md:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item}
                className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-sm text-slate-300"
              >
                {item}
              </div>
            ))}
          </div>
        </Card>

        <Card className="rounded-2xl p-6">
          <p className="text-xs uppercase tracking-[0.28em] text-amber-300">
            対応文書
          </p>
          <div className="mt-6 space-y-4">
            {[
              ["要件定義書", "背景、目的、スコープ、機能要件を整理"],
              ["基本設計書", "画面、機能、フロー、非機能要件を整理"],
              ["詳細設計書", "処理ロジック、項目、例外系を整理"],
              ["テスト仕様書", "単体・結合テストの観点と期待結果を整理"],
            ].map(([label, desc]) => (
              <div
                key={label}
                className="flex items-center justify-between border-b border-slate-800 pb-4"
              >
                <div>
                  <p className="text-lg font-semibold text-slate-100">{label}</p>
                  <p className="text-sm text-slate-500">{desc}</p>
                </div>
                <p className="text-sm text-amber-200">対応済み</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "日本語の業務文書",
            body: "日本の受託開発、社内開発、SI案件でレビューしやすい粒度を意識して文書を整理します。",
          },
          {
            title: "Excel出力",
            body: "プレビューで確認した内容をExcel形式で出力し、社内レビューや顧客確認に回しやすくします。",
          },
          {
            title: "再生成と履歴管理",
            body: "入力内容を見直しながら再生成し、文書ごとの作成履歴を管理できます。",
          },
        ].map((item) => (
          <Card key={item.title} className="rounded-2xl p-6">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
              {item.title}
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-300">{item.body}</p>
          </Card>
        ))}
      </section>

      <section id="about-docs" className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <Card className="rounded-2xl p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-amber-300">
            Docsとは
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-50">
            開発文書の初稿作成とレビュー準備を支援
          </h2>
          <p className="mt-4 text-sm leading-8 text-slate-300">
            Docs（公式サイト: docs.meritledger.org）は、会議メモや案件情報を、要件定義・設計・テストの文書構成へ整理するAIドキュメント生成ツールです。受託開発、SI、社内システム開発の担当者が、初稿作成からExcelでのレビュー準備まで進める用途を想定しています。
          </p>
          <p className="mt-3 text-sm leading-8 text-slate-400">
            生成内容は入力情報に基づくたたき台です。案件固有の条件、正確性、合意事項は担当者が確認してください。リアルタイム共同編集、コメント、承認ワークフローは現在提供していません。
          </p>
          <Link className="mt-5 inline-flex text-sm text-amber-200 hover:text-amber-100" href="/about">
            Docsの運営情報とサービス範囲を見る →
          </Link>
        </Card>
        <Card className="rounded-2xl p-8">
          <h2 className="text-xl font-semibold text-slate-50">
            Docsが向いているケース
          </h2>
          <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-300">
            <li className="border-l border-amber-300/40 pl-3">
              会議メモから要件定義書の初稿を作りたい
            </li>
            <li className="border-l border-amber-300/40 pl-3">
              設計書やテスト仕様書の観点を揃えたい
            </li>
            <li className="border-l border-amber-300/40 pl-3">
              Excelで関係者レビューに回したい
            </li>
          </ul>
        </Card>
      </section>

      <section>
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.36em] text-amber-300">
            Requirements Resources
          </p>
          <h2 className="max-w-4xl text-4xl font-bold leading-tight text-slate-50 md:text-5xl">
            要件定義の無料リソース
          </h2>
          <p className="max-w-3xl text-base leading-8 text-slate-400 md:text-lg">
            書き方を確認し、サンプルで粒度をつかみ、Excelテンプレートとチェックリストでレビューまで進められます。
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            ["要件定義書テンプレート", "Excel構成と記入例。無料ファイルもダウンロードできます。", "/requirements-definition-template"],
            ["要件定義書サンプル", "Webシステム案件の機能・非機能・連携・リスクの記入例。", "/requirements-definition-sample"],
            ["要件定義書の書き方", "ヒアリングからレビュー、合意、基本設計への引継ぎまで。", "/requirements-definition-how-to-write"],
            ["要件定義ツール比較", "Excel、共同編集文書、生成AI、専用AIの選び方。", "/requirements-definition-tools"],
            ["レビュー用チェックリスト", "範囲、機能、非機能、移行、未決事項を確認。", "/requirements-definition-checklist"],
            ["会議メモから要件定義", "発言を背景、目的、要件、制約へ整理する具体例。", "/meeting-notes-to-requirements-definition"],
          ].map(([title, body, href]) => (
            <Card key={href} className="rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-slate-50">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">{body}</p>
              <TrackedLink className="mt-4" variant="text" eventName="seo_demo_click" ctaPosition="home:resource-card" href={href}>
                詳しく見る →
              </TrackedLink>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-slate-50">Docsについてのよくある質問</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {homeFaq.map((item) => (
            <Card key={item.question} className="rounded-2xl p-6">
              <h3 className="text-base font-semibold text-slate-100">
                {item.question}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                {item.answer}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
